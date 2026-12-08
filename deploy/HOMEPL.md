# Putting AnyLearn Labs online at home.pl

home.pl regular hosting cannot run Django, so the site is uploaded as ready-made
HTML pages. The two forms (Współpraca, newsletter) are handled by
`formularz.php`, which home.pl runs and which e-mails each message to you.

## 1. Before the first upload (once)

Already done: `formularz.php` sends from the mailbox `hej@anylearnlabs.io` and
delivers to your Gmail. To change either, edit `$FROM` / `$RECIPIENT` at the top
of `deploy/homepl/formularz.php` and export again. `$FROM` must be a mailbox
that exists in your home.pl panel, in your domain.

## 2. Upload

1. Connect to the server with FTP (e.g. FileZilla) using the FTP details from the
   home.pl panel, or use the panel's file manager.
2. Open the folder your domain points to (in the home.pl panel: domain settings,
   "katalog na serwerze").
3. Upload **the contents** of `do-wgrania/` there (not the folder itself), so that
   `index.html`, `formularz.php` and `.htaccess` sit directly in that folder.
   `.htaccess` starts with a dot: if your FTP program hides it, turn on
   "show hidden files".

## 3. Check

- Open the domain: home page, blog, an article (with the knowledge graph), course,
  Współpraca, O nas.
- Send yourself a test from the Współpraca form. You should see the green
  "Dziękujemy..." message and receive an e-mail. If it says there was an error,
  check `$FROM` in `formularz.php`.
- `.htaccess` always redirects to `https://`, so the SSL certificate in the
  home.pl panel must stay active.

## Updating the site later

The site is no longer edited online. To change content:

1. On your computer, start the site (`run.bat`) and edit in `/admin` as usual.
2. Export it again:
   ```
   venv\Scripts\python manage.py export_static
   ```
   This writes a fresh copy to `dist/homepl/`.
3. Upload it (overwrites files, never deletes any):
   ```
   venv\Scripts\python deploy\upload.py upload .
   ```
   The script reads the FTP login from `anylearn-ftp-server.txt` (server address,
   then username) and `anylearn-ftp-password.txt` in your Windows user folder. You can also upload the contents of `dist/homepl/` by hand.

Newsletter sign-ups arrive as e-mails ("Nowy zapis do newslettera"), since there
is no database online. Keep them in a list or a mailing tool.
