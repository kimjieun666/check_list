"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Search, Download, FileText } from "lucide-react";

interface Customer {
  id: string;
  customerName: string;
  mobile: string;
  email: string;
  address: string;
  company: string;
  customerStatus: string;
  customerNotes: string;
  sales: string;
  createdDate: string;
}

// Mock data untuk demonstrasi
const mockCustomers: Customer[] = [
  {
    id: "1",
    customerName: "Ahmad Rizaldi",
    mobile: "0812-3456-7890",
    email: "ahmad.rizaldi@email.com",
    address: "Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta",
    company: "PT. Teknologi Maju",
    customerStatus: "aktif",
    customerNotes: "Pelanggan prioritas, selalu bayar tepat waktu",
    sales: "ahmad-rizki",
    createdDate: "2024-01-15"
  },
  {
    id: "2",
    customerName: "Siti Nurhaliza",
    mobile: "0813-9876-5432",
    email: "siti.nurhaliza@company.co.id",
    address: "Jl. Gatot Subroto No. 456, Bandung, Jawa Barat",
    company: "CV. Berkah Jaya",
    customerStatus: "prospek",
    customerNotes: "Prospek potensial untuk produk premium",
    sales: "siti-nurhaliza",
    createdDate: "2024-02-20"
  },
  {
    id: "3",
    customerName: "Budi Santoso",
    mobile: "0814-5555-6666",
    email: "budi.santoso@gmail.com",
    address: "Jl. Diponegoro No. 789, Surabaya, Jawa Timur",
    company: "PT. Sejahtera Mandiri",
    customerStatus: "aktif",
    customerNotes: "Pelanggan lama, perlu follow up rutin",
    sales: "budi-santoso",
    createdDate: "2023-11-10"
  },
  {
    id: "4",
    customerName: "Indah Permata Sari",
    mobile: "0815-7777-8888",
    email: "indah.permata@startup.id",
    address: "Jl. HR Rasuna Said No. 321, Jakarta Selatan, DKI Jakarta",
    company: "Startup Innovation Hub",
    customerStatus: "tidak-aktif",
    customerNotes: "Perlu reaktivasi, terakhir transaksi 6 bulan lalu",
    sales: "indah-permata",
    createdDate: "2023-08-05"
  },
  {
    id: "5",
    customerName: "Doni Setiawan",
    mobile: "0816-9999-1111",
    email: "doni.setiawan@perusahaan.com",
    address: "Jl. Ahmad Yani No. 654, Medan, Sumatera Utara",
    company: "PT. Global Ekspor",
    customerStatus: "blacklist",
    customerNotes: "Bermasalah dengan pembayaran, tidak kooperatif",
    sales: "doni-setiawan",
    createdDate: "2023-12-01"
  },
  {
    id: "6",
    customerName: "Maya Sari Dewi",
    mobile: "0817-2222-3333",
    email: "maya.sari@bisnis.co.id",
    address: "Jl. Merdeka No. 147, Yogyakarta, DI Yogyakarta",
    company: "UD. Kreatif Nusantara",
    customerStatus: "prospek",
    customerNotes: "Tertarik dengan paket enterprise",
    sales: "ahmad-rizki",
    createdDate: "2024-03-12"
  }
];

const salesNames: { [key: string]: string } = {
  "ahmad-rizki": "Ahmad Rizki",
  "siti-nurhaliza": "Siti Nurhaliza",
  "budi-santoso": "Budi Santoso",
  "indah-permata": "Indah Permata",
  "doni-setiawan": "Doni Setiawan"
};

export function CustomerReport() {
  const [searchTerm, setSearchTerm] = useState("");
  const [customers] = useState<Customer[]>(mockCustomers);

  const filteredCustomers = customers.filter(customer =>
    customer.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generatePDF = () => {
    const data = filteredCustomers.length > 0 ? filteredCustomers : customers;
    
    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Laporan Data Pelanggan</title>
          <style>
            @page {
              size: A4 landscape;
              margin: 20mm;
            }
            body {
              font-family: Arial, sans-serif;
              font-size: 10px;
              line-height: 1.4;
              margin: 0;
              padding: 0;
            }
            .header {
              text-align: center;
              margin-bottom: 20px;
              border-bottom: 2px solid #333;
              padding-bottom: 10px;
            }
            .header h1 {
              margin: 0;
              font-size: 18px;
              color: #333;
            }
            .header p {
              margin: 5px 0 0 0;
              color: #666;
              font-size: 12px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 10px;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 6px;
              text-align: left;
              font-size: 9px;
            }
            th {
              background-color: #f5f5f5;
              font-weight: bold;
              color: #333;
            }
            tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            .status-badge {
              padding: 2px 6px;
              border-radius: 4px;
              font-size: 8px;
              font-weight: bold;
              color: white;
              text-align: center;
            }
            .status-aktif { background-color: #22c55e; }
            .status-prospek { background-color: #6b7280; }
            .status-tidak-aktif { background-color: #f59e0b; }
            .status-blacklist { background-color: #ef4444; }
            .footer {
              margin-top: 20px;
              text-align: center;
              font-size: 8px;
              color: #666;
              border-top: 1px solid #ddd;
              padding-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>LAPORAN DATA PELANGGAN</h1>
            <p>Tanggal Cetak: ${new Date().toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
            ${searchTerm ? `<p>Filter: ${searchTerm} (${data.length} data)</p>` : `<p>Total Data: ${data.length} pelanggan</p>`}
          </div>
          
          <table>
            <thead>
              <tr>
                <th style="width: 3%">No</th>
                <th style="width: 15%">Nama Pelanggan</th>
                <th style="width: 10%">Mobile</th>
                <th style="width: 15%">Email</th>
                <th style="width: 20%">Alamat</th>
                <th style="width: 12%">Perusahaan</th>
                <th style="width: 8%">Status</th>
                <th style="width: 10%">Sales</th>
                <th style="width: 7%">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              ${data.map((customer, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td><strong>${customer.customerName}</strong></td>
                  <td>${customer.mobile}</td>
                  <td>${customer.email}</td>
                  <td>${customer.address}</td>
                  <td>${customer.company || '-'}</td>
                  <td>
                    <span class="status-badge status-${customer.customerStatus}">
                      ${customer.customerStatus.toUpperCase()}
                    </span>
                  </td>
                  <td>${salesNames[customer.sales] || customer.sales}</td>
                  <td>${new Date(customer.createdDate).toLocaleDateString('id-ID')}</td>
                </tr>
                ${customer.customerNotes ? `
                <tr>
                  <td></td>
                  <td colspan="8" style="background-color: #f0f9ff; font-style: italic; color: #374151;">
                    <strong>Keterangan:</strong> ${customer.customerNotes}
                  </td>
                </tr>
                ` : ''}
              `).join('')}
            </tbody>
          </table>
          
          <div class="footer">
            <p>Laporan ini digenerate secara otomatis pada ${new Date().toLocaleString('id-ID')}</p>
            <p>© 2024 Sistem Manajemen Pelanggan</p>
          </div>
        </body>
      </html>
    `;

    // Create blob and download
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-pelanggan-${searchTerm ? searchTerm.replace(/\s+/g, '-') : 'semua'}-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Show success message
    alert(`Laporan berhasil didownload!\nFile: laporan-pelanggan-${searchTerm ? searchTerm.replace(/\s+/g, '-') : 'semua'}-${new Date().toISOString().split('T')[0]}.html\n\nCatatan: File HTML dapat dibuka di browser dan dicetak sebagai PDF dengan format landscape.`);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "aktif": return "default";
      case "prospek": return "secondary";
      case "blacklist": return "destructive";
      case "tidak-aktif": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Laporan Data Pelanggan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="search">Cari Berdasarkan Nama Pelanggan</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  id="search"
                  placeholder="Masukkan nama pelanggan..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button onClick={generatePDF} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export PDF Landscape
            </Button>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            {searchTerm ? 
              `Menampilkan ${filteredCustomers.length} data dari pencarian "${searchTerm}"` : 
              `Total ${customers.length} data pelanggan`
            }
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">No</TableHead>
                  <TableHead className="min-w-[180px]">Nama Pelanggan</TableHead>
                  <TableHead className="min-w-[130px]">Mobile</TableHead>
                  <TableHead className="min-w-[200px]">Email</TableHead>
                  <TableHead className="min-w-[250px]">Alamat</TableHead>
                  <TableHead className="min-w-[150px]">Perusahaan</TableHead>
                  <TableHead className="min-w-[100px]">Status</TableHead>
                  <TableHead className="min-w-[120px]">Sales</TableHead>
                  <TableHead className="min-w-[100px]">Tanggal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(filteredCustomers.length > 0 ? filteredCustomers : customers).map((customer, index) => (
                  <>
                    <TableRow key={customer.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>
                        <div className="font-medium">{customer.customerName}</div>
                      </TableCell>
                      <TableCell>{customer.mobile}</TableCell>
                      <TableCell>{customer.email}</TableCell>
                      <TableCell>
                        <div className="max-w-[250px] truncate" title={customer.address}>
                          {customer.address}
                        </div>
                      </TableCell>
                      <TableCell>{customer.company || "-"}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(customer.customerStatus)}>
                          {customer.customerStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>{salesNames[customer.sales] || customer.sales}</TableCell>
                      <TableCell>
                        {new Date(customer.createdDate).toLocaleDateString('id-ID')}
                      </TableCell>
                    </TableRow>
                    {customer.customerNotes && (
                      <TableRow key={`${customer.id}-notes`} className="bg-muted/50">
                        <TableCell></TableCell>
                        <TableCell colSpan={8} className="text-sm italic text-muted-foreground">
                          <strong>Keterangan:</strong> {customer.customerNotes}
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      {filteredCustomers.length === 0 && searchTerm && (
        <Card>
          <CardContent className="text-center py-8">
            <div className="text-muted-foreground">
              <Search className="h-8 w-8 mx-auto mb-2" />
              <p>Tidak ada data pelanggan dengan nama "{searchTerm}"</p>
              <Button 
                variant="outline" 
                onClick={() => setSearchTerm("")}
                className="mt-2"
              >
                Tampilkan Semua Data
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}