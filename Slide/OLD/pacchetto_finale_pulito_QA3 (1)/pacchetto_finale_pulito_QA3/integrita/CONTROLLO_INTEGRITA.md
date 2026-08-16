# Controllo integrita

L'archivio contiene sorgenti, PDF modulari, PDF aggregati, notebook di laboratorio, guide, mappe e indici.

Controlli inclusi:
- `MANIFEST.txt`: elenco dei file dell'archivio;
- `SHA256SUMS.txt`: checksum SHA-256 dei file elencati nel manifest.

Per verificare l'integrita dall'interno della cartella principale:

```bash
sha256sum -c integrita/SHA256SUMS.txt
```
