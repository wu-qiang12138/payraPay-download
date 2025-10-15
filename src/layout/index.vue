<template>
  <div class="container">
    <div class="share">
      <div>
        <div class="logo">
          <img src="../../public/images/logo.png" alt="">
        </div>
        <div class="capturecenter">
          <div class="title">{{phone}}</div>
          <div class="title2">invites you to claim your ${{price}}!.</div>
          <div class="code">
            <div class="codename">Invitation code:</div>
            <div class="codetext">{{invitationCode}}</div>
          </div>
          <div class="btn line4_copy_btn" :data-clipboard-text="invitationCode" @click="handleInstall()">Join now</div>
        </div>
        <div class="eventview">
          <div class="title">Event Guidelines</div>
          <div class="text">1.Register successfully to receive a ${{price}} reward. When you place a Buy Order, your
            referrer will also earn a generous reward. <br> <br>
            2. Each phone number can only claim the reward once. <br><br>
            3. The rewards earned from inviting friends can
            only be used by the inviter on this platform. Any
            violations may result in account suspension.
            <br><br>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import { $getc } from '@/api/index'
export default {
  name: "GoogleWebappIndex",

  data() {
    return {
      invitationCode: "",
      phone: "",
      price: "",
      url: ""
    };
  },

  mounted() {
    let currenturlHash = new URL(location.href).search.substring(1).split('&');
    if (new URL(location.href).search) {
      const hashParams = {};
      currenturlHash.forEach(pair => {
        const [key, value] = pair.split('=');
        hashParams[key] = decodeURIComponent(value);
      });

      this.invitationCode = hashParams.invitationCode
      this.phone = hashParams.phone
      this.price = hashParams.price
    } else {
      this.invitationCode = this.$route.query.invitationCode
      this.phone = this.$route.query.phone
      this.price = this.$route.query.price
    }
    $getc().then(res => {
      this.url = res.data
    })
  },

  methods: {
    handleInstall() {


      new this.clipboard(".line4_copy_btn");

      var tirme = window.setTimeout(() => {
        window.location.href = this.url
        clearTimeout(tirme)
      }, 1000)
    },
  },
};
</script>

<style lang="less" scoped>
* {
  font-size: 0.14rem;
  color: #444;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.container {
  width: 100%;
  min-height: 100vh;
  background: #F1F3F4;
  display: flex;
  flex-direction: column;
  padding-top: 1.3333rem
}

.logo {
  width: 2.4533rem;
  height: 2.4533rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border-radius: 1.2267rem;
  margin: 1.0667rem auto 0;
  position: relative;
  z-index: 1;

  img {
    width: 2.0533rem;
    height: 2.0533rem;
    border-radius: 1.2267rem;


  }
}



.capturecenter {
  width: 8.9333rem;

  background: #f7f7f7;
  border-radius: .4267rem 1.8133rem .4267rem .4267rem;
  margin: -1.1467rem auto 0;
  padding-bottom: .8rem;

  .title {
    width: 100%;

    font-family: Poppins, Poppins;
    font-weight: bold;
    font-size: .4267rem;
    color: #222625;
    text-align: center;
    font-style: normal;
    padding-top: 1.5733rem;
  }

  .title2 {
    width: 100%;
    font-family: Poppins, Poppins;
    font-weight: 400;
    font-size: .32rem;
    color: #6E6E6E;
    text-align: center;
    font-style: normal;
    margin-top: .08rem;
  }

  .qrcodebg {
    width: 4.5067rem;
    height: 145px;
    margin: .9067rem auto 0;
    background: url("../../public/images/3.png") no-repeat center center/100% 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    .qrcode {
      width: 2.8533rem;
      height: 2.8533rem;
      background: #d8d8d8;
      border-radius: .16rem;
    }
  }

  .code {
    width: 7.8133rem;
    height: 1.8133rem;
    background: #F1F3F4;
    border-radius: .2667rem;
    margin: .88rem auto 0;

    .codename {
      width: 100%;
      padding-top: .2933rem;
      font-family: Poppins, Poppins;
      font-weight: 400;
      font-size: .3733rem;
      color: #222625;

      text-align: center;
      font-style: normal;
    }

    .codetext {
      width: 100%;
      padding-top: .08rem;
      font-family: Poppins, Poppins;
      font-weight: bold;
      font-size: .4267rem;
      color: #222625;

      text-align: center;
      font-style: normal;
    }
  }
}

.btn {
  width: 6.16rem;
  height: 1.28rem;
  background: #0164ED;
  border-radius: .16rem;

  font-family: Poppins, Poppins;
  font-weight: bold;
  font-size: .4267rem;
  color: #FFFFFF;
  line-height: 1.28rem;
  text-align: center;
  font-style: normal;
  margin: .9067rem auto 0;
}

.eventview {
  width: 8.9333rem;

  background: #FFFFFF;
  border-radius: .4267rem;
  margin: .5333rem auto 0;
  margin-bottom: .5333rem;
  box-sizing: border-box;
  padding: .6933rem .56rem;

  .title {
    width: 100%;
    height: .5333rem;
    font-family: Poppins, Poppins;
    font-weight: 400;
    font-size: .3733rem;
    color: #222625;
    line-height: .5333rem;
    text-align: center;
    font-style: normal;

  }

  .text {
    width: 100%;

    font-family: Poppins, Poppins;
    font-weight: 400;
    font-size: 12px;
    color: #6E6E6E;
    line-height: .48rem;
    text-align: left;
    font-style: normal;
    margin-top: .5333rem;
  }
}
</style>
