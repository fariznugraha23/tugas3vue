 Vue.component('info-mk', {

  props:['item'],

  template:`

    <div>

      <strong>
        {{ item.kode }}
      </strong>

      <br>

      {{ item.judul }}

    </div>

  `

});
  Vue.component('stok-item', {

  props:['item'],

  template:`
    <tr>

    <td>
      <info-mk
        :item="item">
      </info-mk>
    </td>

      <td>{{ item.kategori }}</td>

      <td>{{ item.upbjj }}</td>

      <td>{{ item.lokasiRak }}</td>

      <td>
        Rp {{ item.harga.toLocaleString() }}
      </td>

      <td>
        <input
          type="number"
          v-model.number="item.qty"
          style="width:80px"
        >
      </td>

      <td>{{ item.safety }}</td>

      <td>
        <status-stok
          :item="item">
        </status-stok>
      </td>

      <td v-html="item.catatanHTML"></td>

      <td>
        <button class="btn-warning">
          Simpan
        </button>
      </td>

    </tr>
  `,

  computed:{

    statusClass(){

      if(this.item.qty == 0){
        return 'danger';
      }

      if(this.item.qty < this.item.safety){
        return 'warning';
      }

      return 'aman';

    }

  }

});
Vue.component('status-stok', {

  props:['item'],

  template:`

    <span
      class="status"
      :class="statusClass"
    >

      <span v-if="item.qty == 0">
        ❌ Kosong
      </span>

      <span v-else-if="item.qty < item.safety">
        ⚠️ Menipis
      </span>

      <span v-else>
        ✅ Aman
      </span>

    </span>

  `,

  computed:{

    statusClass(){

      if(this.item.qty == 0){
        return 'danger';
      }

      if(this.item.qty < this.item.safety){
        return 'warning';
      }

      return 'aman';

    }

  }

});