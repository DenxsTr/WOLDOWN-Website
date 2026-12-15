import os
import re
import shutil
import tempfile
import asyncio
import socket
import ipaddress
from pathlib import Path
from urllib.parse import urlparse
from typing import Optional

import yt_dlp

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, HttpUrl
from starlette.background import BackgroundTask

app = FastAPI(title="WOLDOWN API", version="1.0.0")

origins = [
    "https://woldown.denxsmusic.workers.dev",
    "http://localhost:3000",
    "http://127.0.0.1:8000"
]

extra_origins = os.getenv("ALLOWED_ORIGINS", "")
if extra_origins:
    origins.extend(x.strip() for x in extra_origins.split(",") if x.strip())

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

semaphore = asyncio.Semaphore(1)


class AnalyzeRequest(BaseModel):
    url: HttpUrl


class DownloadRequest(BaseModel):
    url: HttpUrl
    format: str
    quality: Optional[str] = "best"


def validate_url(url: str):
    parsed = urlparse(url)

    if parsed.scheme not in ("http", "https"):
        raise HTTPException(400, "Only HTTP and HTTPS links are supported.")

    if not parsed.hostname:
        raise HTTPException(400, "Invalid URL.")

    try:
        addresses = socket.getaddrinfo(parsed.hostname, None)
        for address in addresses:
            ip = ipaddress.ip_address(address[4][0])
            if not ip.is_global:
                raise HTTPException(400, "This address is not allowed.")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(400, "Could not verify the URL.")


def clean_filename(name):
    name = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name)
    return name[:120] or "WOLDOWN_Download"


def youtube_options():
    return {
        "extractor_args": {
            "youtube": {
                "player_client": ["mweb", "tv", "web_safari"]
            }
        }
    }


def extract_info(url):
    options = {
        "quiet": True,
        "no_warnings": True,
        "skip_download": True,
        "noplaylist": True,
        "socket_timeout": 20,
        **youtube_options()
    }

    with yt_dlp.YoutubeDL(options) as ydl:
        return ydl.extract_info(url, download=False)


@app.get("/")
def home():
    return {
        "name": "WOLDOWN API",
        "status": "online",
        "version": "1.0.0"
    }


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/analyze")
async def analyze(data: AnalyzeRequest):
    url = str(data.url)
    validate_url(url)

    async with semaphore:
        try:
            info = await asyncio.to_thread(extract_info, url)

            if info.get("is_live"):
                raise HTTPException(400, "Live streams are not supported.")

            duration = info.get("duration")
            if duration and duration > 7200:
                raise HTTPException(400, "Maximum supported duration is 2 hours.")

            return {
                "title": info.get("title", "Unknown"),
                "thumbnail": info.get("thumbnail"),
                "duration": duration,
                "uploader": info.get("uploader"),
                "formats": [
                    "mp3", "wav", "flac", "m4a", "opus",
                    "ogg", "mp4", "webm", "mkv"
                ]
            }

        except HTTPException:
            raise
        except Exception as error:
            raise HTTPException(
                400,
                f"Could not analyze media: {str(error)[:250]}"
            )


@app.post("/download")
async def download(data: DownloadRequest):
    url = str(data.url)
    validate_url(url)

    allowed = [
        "mp3", "wav", "flac", "m4a", "opus",
        "ogg", "mp4", "webm", "mkv"
    ]

    fmt = data.format.lower()

    if fmt not in allowed:
        raise HTTPException(400, "Unsupported format.")

    async with semaphore:
        temp_dir = tempfile.mkdtemp(prefix="woldown_")

        try:
            options = {
                "outtmpl": str(Path(temp_dir) / "%(title).100s.%(ext)s"),
                "quiet": True,
                "no_warnings": True,
                "noplaylist": True,
                "socket_timeout": 30,
                **youtube_options(),
                "max_filesize": 500 * 1024 * 1024,
                "restrictfilenames": True,
            }

            if fmt in ["mp3", "wav", "flac", "m4a", "opus", "ogg"]:
                codec = {
                    "mp3": "mp3",
                    "wav": "wav",
                    "flac": "flac",
                    "m4a": "m4a",
                    "opus": "opus",
                    "ogg": "vorbis"
                }[fmt]

                options["format"] = "bestaudio/best"
                options["postprocessors"] = [{
                    "key": "FFmpegExtractAudio",
                    "preferredcodec": codec,
                    "preferredquality": "192"
                }]
            else:
                options["format"] = "bestvideo+bestaudio/best"
                options["merge_output_format"] = fmt

            def run_download():
                with yt_dlp.YoutubeDL(options) as ydl:
                    ydl.download([url])

            await asyncio.to_thread(run_download)

            files = [
                p for p in Path(temp_dir).iterdir()
                if p.is_file() and p.stat().st_size > 0
            ]

            if not files:
                raise RuntimeError("The downloaded file could not be found.")

            result = max(files, key=lambda p: p.stat().st_size)

            return FileResponse(
                path=str(result),
                filename=clean_filename(result.name),
                media_type="application/octet-stream",
                background=BackgroundTask(shutil.rmtree, temp_dir, True)
            )

        except Exception as error:
            shutil.rmtree(temp_dir, ignore_errors=True)
            raise HTTPException(
                400,
                f"Download failed: {str(error)[:300]}"
            )
