"""File stok TIRUAN (produk toko contoh) untuk adegan Update Stok ep11: python3 scripts/rekam/11-buat-file-stok.py <folder>"""
import openpyxl,sys
P=[('Tunik Alnaira','2900001','78000',[('Baby Blue / L','TNKLD1',20),('Baby Blue / XL','TNKLD2',20),('Coksu / L','TNKLD3',20),('Army / XL','TNKLD6',20)]),
('Syahreena Homedress','2900002','132000',[('Motif 2 / L','SYHRA1',20),('Motif 3 / L','SYHRA3',18),('Motif 7 / XL','SYHRA6',20)]),
('Scarf Samastha','2900003','60000',[('Luxuryous','SCRFI1',20),('Rich World','SCRFI2',20)])]
C="et_title_product_id et_title_product_name et_title_variation_id et_title_variation_name et_title_parent_sku et_title_variation_sku et_title_variation_price ps_gtin_code et_title_variation_stock ps_minimum_purchase_quantity ps_maximum_purchase_quantity ps_maximum_purchase_quantity_start_date ps_maximum_purchase_quantity_time_period ps_maximum_purchase_quantity_end_date et_title_reason".split()
L=["Kode Produk","Nama Produk","Kode Variasi","Nama Variasi","SKU Induk","SKU","Harga","GTIN","Stok"]
w=openpyxl.Workbook();s=w.active;s.title='Sheet1';s.append(C);s.append(['sales_info']);s.append(L);s.append(['Wajib']);s.append(['']);s.append(['Jangan ubah'])
n=1
for nm,pid,h,vs in P:
  for v,k,st in vs:
    s.append([pid,nm,str(39000000000+n),v,'',k,h,'',str(st)]);n+=1
w.save(sys.argv[1]+'/mass_update_sales_info_20261223.xlsx')
w=openpyxl.Workbook();s=w.active;s.title='Sheet1'
s.append(["Nama Produk","ID Produk","SKU","SKU Penjual","ID SKU","Jumlah yang tersedia","Jumlah yang dikunci","Jumlah penambahan stok yang disarankan","Total di Gudang Utama"])
s.append(['']*5+['Stok','Stok','Jumlah','Isi']);s.append(['Tidak bisa diubah']*8+['Bisa diubah'])
for nm,pid,h,vs in P:
  for v,k,st in vs:
    s.append([nm,'173000000'+pid,v,k,'17400000000000'+str(1000+n),st,0,0,st]);n+=1
w.save(sys.argv[1]+'/Tiktoksellercenter_stock_all_20261223.xlsx')
