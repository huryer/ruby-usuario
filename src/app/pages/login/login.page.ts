import { Component, OnInit } from '@angular/core';

import { FormControl, FormGroup, Validators } from '@angular/forms';

import { DatePipe } from '@angular/common';
import { NavController, AlertController } from '@ionic/angular';

import { AngularFireAuth } from '@angular/fire/auth';
import { AuthenticationService } from '../../services/authentication.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  providers: [DatePipe]
})

export class LoginPage implements OnInit {

  private loginFormGroup: FormGroup;

  constructor(private navCtrl: NavController,
              private alertCtrl: AlertController,
              private afAuth: AngularFireAuth,
              private authenticator: AuthenticationService) { }

  ngOnInit() {
    this.loginFormGroup = new FormGroup({
      email: new FormControl('', [Validators.required]),
      senha: new FormControl('', [Validators.required])
    });
  }

  get email() { return this.loginFormGroup.get('email'); }
  get senha() { return this.loginFormGroup.get('senha'); }

  async presentAlert() { // to do
    const alert = await this.alertCtrl.create({
      header: 'Erro',
      message: 'Alo teste!!!!!!!!!!!!',
      buttons: ['OK']
    });
    await alert.present();
  }

  signUp() {
    this.navCtrl.navigateForward('/cadastro');
  }

  signIn(value) {
    this.authenticator.loginUser(value)
    .then(res => {
      console.log(res);
      this.navCtrl.navigateForward(`home/:1`);
    }, err => {
      // todo alert
    });
  }

  _loginFormGroup() {
    return this.loginFormGroup;
  }

}
