"""Isi kolom Nomor Resi di hasil Ekspor Excel, sisakan paket contoh A16 saja: python3 A16-isi-resi.py ekspor.xlsx resi-isi.xlsx"""
import sys, openpyxl
RESI = {'7c405627': 'JX0000160011', 'ebe69956': 'JX0000160012', '2c8a3efd': 'JX0000160013'}
wb = openpyxl.load_workbook(sys.argv[1]); ws = wb.active
kepala = {str(c.value).strip(): c.column for c in ws[1]}; print(kepala)
for r in range(ws.max_row, 1, -1):
    resi = RESI.get(str(ws.cell(r, kepala['ID Paket']).value or '')[:8].lower())
    if resi: ws.cell(r, kepala['Nomor Resi']).value = resi; print([c.value for c in ws[r]])
    else: ws.delete_rows(r)
wb.save(sys.argv[2])
