new Vue({
  el: '#app',

  data: {
    search: '',
    selectedKategori: '',
    selectedUPBJJ: '',
    ...dataBahanAjar
    
  },

  computed: {
    filteredStok() {
      return this.stok.filter(item => {
        const cocokSearch =
          item.judul.toLowerCase().includes(this.search.toLowerCase()) ||
          item.kode.toLowerCase().includes(this.search.toLowerCase());

        const cocokKategori =
          this.selectedKategori === '' ||
          item.kategori === this.selectedKategori;

        const cocokUPBJJ =
          this.selectedUPBJJ === '' ||
          item.upbjj === this.selectedUPBJJ;

        return cocokSearch && cocokKategori && cocokUPBJJ;
      });
    }
  },

methods: {

  formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(angka);
  },

  statusStok(item) {
    if (item.qty <= item.safety) {
      return 'Stok Menipis';
    }

    return 'Aman';
  },

  tambahStok() {
    this.stok.push({
      kode: this.form.kode,
      judul: this.form.judul,
      kategori: this.form.kategori,
      upbjj: this.form.upbjj,
      lokasiRak: this.form.lokasiRak,
      harga: this.form.harga,
      qty: this.form.qty,
      safety: this.form.safety,
      catatanHTML: this.form.catatanHTML
    });

    this.resetForm();
  },

  editStok(index) {
    this.form = { ...this.stok[index] };
    this.editIndex = index;
  },

  updateStok() {
    this.stok.splice(this.editIndex, 1, {
      ...this.form
    });

    this.resetForm();
  },

  hapusStok(index) {
    if (confirm('Hapus data stok ini?')) {
      this.stok.splice(index, 1);
    }
  },

  resetForm() {
    this.form = {
      kode: '',
      judul: '',
      kategori: '',
      upbjj: '',
      lokasiRak: '',
      harga: 0,
      qty: 0,
      safety: 0,
      catatanHTML: ''
    };

    this.editIndex = -1;
  }
}
});