"use client";

import { useForm } from "react-hook-form@7.55.0";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface CustomerFormData {
  customerName: string;
  mobile: string;
  email: string;
  address: string;
  company: string;
  customerStatus: string;
  customerNotes: string;
  sales: string;
}

export function CustomerForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset
  } = useForm<CustomerFormData>();

  const customerStatus = watch("customerStatus");
  const sales = watch("sales");

  const onSubmit = (data: CustomerFormData) => {
    console.log("Customer Data:", data);
    // Here you would typically send the data to your backend
    alert("Data pelanggan berhasil disimpan!");
  };

  const handleReset = () => {
    reset();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader className="pb-6">
          <CardTitle className="text-center">Input Data Pelanggan</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Row 1: Customer Name and Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName" className="flex items-center gap-1">
                  Nama Pelanggan
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="customerName"
                  placeholder="Masukkan nama pelanggan"
                  {...register("customerName", {
                    required: "Nama pelanggan wajib diisi"
                  })}
                  className={errors.customerName ? "border-destructive" : ""}
                />
                {errors.customerName && (
                  <p className="text-sm text-destructive">{errors.customerName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="mobile" className="flex items-center gap-1">
                  Mobile
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="08XX-XXXX-XXXX"
                  {...register("mobile", {
                    required: "Nomor mobile wajib diisi",
                    pattern: {
                      value: /^[0-9+\-\s()]+$/,
                      message: "Format nomor mobile tidak valid"
                    }
                  })}
                  className={errors.mobile ? "border-destructive" : ""}
                />
                {errors.mobile && (
                  <p className="text-sm text-destructive">{errors.mobile.message}</p>
                )}
              </div>
            </div>

            {/* Row 2: Email and Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-1">
                  Email
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  {...register("email", {
                    required: "Email wajib diisi",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Format email tidak valid"
                    }
                  })}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Perusahaan</Label>
                <Input
                  id="company"
                  placeholder="Nama perusahaan"
                  {...register("company")}
                />
              </div>
            </div>

            {/* Row 3: Address (Full Width) */}
            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-1">
                Alamat
                <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="address"
                placeholder="Masukkan alamat lengkap"
                rows={3}
                {...register("address", {
                  required: "Alamat wajib diisi"
                })}
                className={errors.address ? "border-destructive" : ""}
              />
              {errors.address && (
                <p className="text-sm text-destructive">{errors.address.message}</p>
              )}
            </div>

            {/* Row 4: Customer Status and Sales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  Status Pelanggan
                  <span className="text-destructive">*</span>
                </Label>
                <Select
                  onValueChange={(value) => setValue("customerStatus", value)}
                  {...register("customerStatus", {
                    required: "Status pelanggan wajib dipilih"
                  })}
                >
                  <SelectTrigger className={errors.customerStatus ? "border-destructive" : ""}>
                    <SelectValue placeholder="Pilih status pelanggan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prospek">Prospek</SelectItem>
                    <SelectItem value="aktif">Aktif</SelectItem>
                    <SelectItem value="tidak-aktif">Tidak Aktif</SelectItem>
                    <SelectItem value="blacklist">Blacklist</SelectItem>
                  </SelectContent>
                </Select>
                {errors.customerStatus && (
                  <p className="text-sm text-destructive">{errors.customerStatus.message}</p>
                )}
                {customerStatus && (
                  <div className="flex gap-2">
                    <Badge 
                      variant={
                        customerStatus === "aktif" ? "default" :
                        customerStatus === "prospek" ? "secondary" :
                        customerStatus === "blacklist" ? "destructive" : "outline"
                      }
                    >
                      {customerStatus}
                    </Badge>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  Sales
                  <span className="text-destructive">*</span>
                </Label>
                <Select
                  onValueChange={(value) => setValue("sales", value)}
                  {...register("sales", {
                    required: "Sales wajib dipilih"
                  })}
                >
                  <SelectTrigger className={errors.sales ? "border-destructive" : ""}>
                    <SelectValue placeholder="Pilih sales" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ahmad-rizki">Ahmad Rizki</SelectItem>
                    <SelectItem value="siti-nurhaliza">Siti Nurhaliza</SelectItem>
                    <SelectItem value="budi-santoso">Budi Santoso</SelectItem>
                    <SelectItem value="indah-permata">Indah Permata</SelectItem>
                    <SelectItem value="doni-setiawan">Doni Setiawan</SelectItem>
                  </SelectContent>
                </Select>
                {errors.sales && (
                  <p className="text-sm text-destructive">{errors.sales.message}</p>
                )}
              </div>
            </div>

            {/* Row 5: Customer Notes (Full Width) */}
            <div className="space-y-2">
              <Label htmlFor="customerNotes">Keterangan Pelanggan</Label>
              <Textarea
                id="customerNotes"
                placeholder="Tambahkan catatan atau keterangan khusus tentang pelanggan..."
                rows={4}
                {...register("customerNotes")}
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
              <Button type="submit" className="flex-1">
                Simpan Data Pelanggan
              </Button>
              <Button type="button" variant="outline" onClick={handleReset} className="flex-1 sm:flex-none">
                Reset Form
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}