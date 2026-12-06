import http.server, socketserver, webbrowser, os

PORT = 5500
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print(fmt % args)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    url = f"http://localhost:{PORT}/index.html"
    print(f"Ember Room running at {url}  (press Ctrl+C to stop)")
    webbrowser.open(url)
    httpd.serve_forever()
