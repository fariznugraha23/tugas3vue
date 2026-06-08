new Vue({
  el: '#trackingApp',

  data: {
    noDO: '',
    hasilTracking: null,
    tracking: dataBahanAjar.tracking
  },

  methods: {
    cariDO() {
      this.hasilTracking = this.tracking[this.noDO] || null;
    }
  }
});