Vue.component('tracking-status', {

  props:['status'],

  template:`

    <span
      class="status"
      :class="statusClass"
    >
      {{ status }}
    </span>

  `,

  computed:{

    statusClass(){

      if(this.status == 'Dalam Perjalanan'){
        return 'dalam';
      }

      if(this.status == 'Selesai'){
        return 'selesai';
      }

      return 'pending';

    }

  }

});
Vue.component('timeline-item', {

  props:['jalan'],

  template:`

    <div class="timeline-item">

      <strong>
        {{ jalan.waktu }}
      </strong>

      <br>

      {{ jalan.keterangan }}

    </div>

  `

});
Vue.component('mahasiswa-info', {

  props:['item'],

  template:`

    <div>

      {{ item.nama }}

      <br>

      <small>
        {{ item.nim }}
      </small>

    </div>

  `

});