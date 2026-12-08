#!/usr/bin/env python3
# The Bitcoin node's RPC for the coordinator, on 127.0.0.1:8332: forwards each call to the RPC of
# the node the Bitcoin Node action chose (Knots (BLAKE2b) Companion or Bitcoin Knots;
# NODE_RPC_UPSTREAM, its address on StartOS's bridge) with the node's
# current cookie, read again for every call, so a restart of the node (which writes a new cookie)
# needs no restart here. Whatever user and password the caller sends are ignored. Only the
# coordinator (address checks for on-chain payouts; with on-chain escrow, its watch-only wallet,
# fees and broadcasts) and the panel (block height, the watch-only wallet) use it.
import base64
import os
import re
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

UPSTREAM = os.environ.get("NODE_RPC_UPSTREAM", "")
COOKIE = os.environ.get("NODE_RPC_COOKIE", "/mnt/bitcoind/.cookie")


class Handler(BaseHTTPRequestHandler):
    server_version = "node-rpc"

    def log_message(self, *a):
        pass

    def reply(self, code, body, ctype="application/json"):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        if not UPSTREAM:
            return self.reply(503, b'{"result":null,"error":{"code":-1,"message":"The Bitcoin node chosen in the Bitcoin Node action is not installed or not running"},"id":null}')
        try:
            with open(COOKIE) as f:
                auth = base64.b64encode(f.read().strip().encode()).decode()
        except OSError:
            return self.reply(503, b'{"result":null,"error":{"code":-1,"message":"The node has not written its cookie yet"},"id":null}')
        # The node's root, or one wallet's endpoint (/wallet/<name>: the on-chain escrow's
        # watch-only wallet); nothing else.
        path = self.path if re.fullmatch(r"/(wallet/[A-Za-z0-9._%-]{1,64})?", self.path) else "/"
        req = urllib.request.Request("http://%s%s" % (UPSTREAM, path), data=body, method="POST", headers={
            "Content-Type": "application/json", "Authorization": "Basic " + auth})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return self.reply(r.status, r.read())
        except urllib.error.HTTPError as e:
            return self.reply(e.code, e.read())
        except Exception as e:
            return self.reply(502, ('{"result":null,"error":{"code":-1,"message":"%s"},"id":null}' % e.__class__.__name__).encode())


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 8332), Handler).serve_forever()
