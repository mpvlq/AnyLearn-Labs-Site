r"""
Upload dist/homepl to home.pl over encrypted FTP (FTPS).

    venv\Scripts\python deploy\upload.py list [FOLDER]    # show a server folder
    venv\Scripts\python deploy\upload.py upload FOLDER    # upload the site into it

The login is read from two files in your Windows user folder, outside the project,
so it does not reach git:
    anylearn-ftp-server.txt      line 1: server address, line 2: username
    anylearn-ftp-password.txt    the password
Files are added or overwritten; nothing is ever deleted on the server.
"""
import argparse
import ftplib
import ssl
import sys
from pathlib import Path

SERVER_FILE = Path.home() / 'anylearn-ftp-server.txt'
PASSWORD_FILE = Path.home() / 'anylearn-ftp-password.txt'
SOURCE = Path(__file__).resolve().parent.parent / 'dist' / 'homepl'


class FTPS(ftplib.FTP_TLS):
    """FTP_TLS that reuses the TLS session for data, which many servers require."""

    def ntransfercmd(self, cmd, rest=None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p:
            conn = self.context.wrap_socket(conn, server_hostname=self.host,
                                            session=self.sock.session)
        return conn, size


def connect():
    server = SERVER_FILE.read_text(encoding='utf-8-sig').split() if SERVER_FILE.exists() else []
    if len(server) != 2:
        sys.exit(f'Put the FTP server address and username on two lines in {SERVER_FILE} first.')
    host, user = server
    password = ''
    if PASSWORD_FILE.exists():
        password = PASSWORD_FILE.read_text(encoding='utf-8-sig').strip()
    if not password:
        sys.exit(f'Put the FTP password in {PASSWORD_FILE} first.')
    ftp = FTPS(context=ssl.create_default_context(), timeout=60, encoding='utf-8')
    ftp.connect(host, 21)
    ftp.login(user, password)
    ftp.prot_p()
    return ftp


def upload(ftp, folder):
    files = [p for p in SOURCE.rglob('*') if p.is_file()]
    if not (SOURCE / 'index.html').is_file():
        sys.exit('dist/homepl is missing. Run: python manage.py export_static')
    ftp.cwd(folder)
    root = ftp.pwd()
    if 'index.html' not in [name.rsplit('/', 1)[-1] for name in ftp.nlst()]:
        sys.exit(f'{root} has no index.html, so it does not look like the site folder.')

    for directory in sorted(p for p in SOURCE.rglob('*') if p.is_dir()):
        remote = f"{root.rstrip('/')}/{directory.relative_to(SOURCE).as_posix()}"
        try:
            ftp.cwd(remote)
        except ftplib.error_perm:
            ftp.mkd(remote)

    # Pages go last, so they never point to files that are not there yet.
    files.sort(key=lambda p: (p.suffix == '.html', p.as_posix()))
    ftp.voidcmd('TYPE I')
    for path in files:
        rel = path.relative_to(SOURCE).as_posix()
        remote = f"{root.rstrip('/')}/{rel}"
        with path.open('rb') as fh:
            ftp.storbinary(f'STOR {remote}', fh)
        if ftp.size(remote) != path.stat().st_size:
            sys.exit(f'Size mismatch after uploading {rel}')
        print(f'  {rel}')
    print(f'Uploaded {len(files)} files to {root}')


def main():
    parser = argparse.ArgumentParser(description='Upload dist/homepl to home.pl')
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('list').add_argument('folder', nargs='?', default='.')
    sub.add_parser('upload').add_argument('folder')
    args = parser.parse_args()

    with connect() as ftp:
        if args.command == 'list':
            ftp.cwd(args.folder)
            print(ftp.pwd())
            ftp.retrlines('LIST -a')
        else:
            upload(ftp, args.folder)


if __name__ == '__main__':
    main()
