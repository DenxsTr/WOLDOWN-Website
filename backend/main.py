```python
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


def youtube_options


