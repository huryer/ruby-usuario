import { Component, OnInit } from '@angular/core';

import { DatePipe } from '@angular/common';

import { ViewChild } from '@angular/core';
import { Slides } from 'ionic-angular';
import { Tag } from '../../models/tag/tag';
import { Usuario } from '../../models/usuario/usuario';
import { Tema } from '../../models/tema/tema';

import { AuthenticationService } from '../../services/authentication.service';
import { FormControl, FormGroup, Validators, FormBuilder } from '@angular/forms';


@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  providers: [DatePipe],
})

export class CadastroPage implements OnInit {
  constructor(private datePipe: DatePipe,
              private formBuilder: FormBuilder) { }

  @ViewChild('slide', {static: false}) slide: Slides;

  registerFormGroup: FormGroup;
  errorMessage = '';
  successMessage = '';
  validationMessages = {
    nome: [
      { type: 'required', message: 'Por favor, informe o seu nome.' }
    ],
    email: [
      { type: 'required', message: 'Um Email precisa ser informado.' },
      { type: 'pattern', message: 'O Email precisa ser válido.' }
    ],
    senha: [
      { type: 'required', message: 'Uma senha precisa ser informada.' },
      { type: 'minlength', message: 'A senha precisa ter, no mínimo, 5 caracteres.' }
    ],
    contraSenha: [
      { type: 'required', message: 'Confirme a sua senha.' },
      { type: 'minlength', message: 'As senhas não conferem.' }
    ],
    dataNasc: [
      { type: 'required', message: 'Informe sua a data de nascimento.' }
    ],
    sexo: [
      { type: 'required', message: 'Escolha uma opção para o Sexo.' },
    ]
 };

  public chipOpts: Tag[] = [{
    id: 1,
    tag: 'Livros',
    icon: 'add-circle',
    color: 'success'
  },
  {
    id: 2,
    tag: 'Tecnologia',
    icon: 'add-circle',
    color: 'primary'
  },
  {
    id: 3,
    tag: 'Jogos',
    icon: 'add-circle',
    color: 'warning'
  }];
  public selChips: Tag[] = [{
    id: 3,
    tag: 'Moda',
    icon: 'close-circle',
    color: 'danger'
  },
  {
    id: 4,
    tag: 'Veículos',
    icon: 'close-circle',
    color: 'tertiary'
  }];

  filteredItems: Tag[];

  ngOnInit() {
    this.filteredItems = Object.assign([], this.chipOpts);
    this.registerFormGroup = this.formBuilder.group({
      nome: new FormControl('', Validators.compose([
        Validators.required
      ])),
      email: new FormControl('', Validators.compose([
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[a-zA-Z]+(\.[a-zA-Z]+)?$')
      ])),
      senha: new FormControl('', Validators.compose([
        Validators.minLength(5),
        Validators.required
      ])),
      contraSenha: new FormControl('', Validators.compose([
        Validators.minLength(5),
        Validators.required
      ])),
      dataNasc: new FormControl('', Validators.compose([
        Validators.required
      ])),
      sexo: new FormControl('', Validators.compose([
        Validators.required
      ])),
    });
  }

  get nome() { return this.registerFormGroup.get('nome'); }
  get email() { return this.registerFormGroup.get('email'); }
  get senha() { return this.registerFormGroup.get('senha'); }
  get contraSenha() { return this.registerFormGroup.get('contraSenha'); }
  get dataNasc() { return this.registerFormGroup.get('dataNasc'); }
  get sexo() { return this.registerFormGroup.get('sexo'); }

  next() {
    this.slide.slideNext();
  }

  prev() {
    if (this.slide.getActiveIndex == (0)) { // TODO
      this.validarFormCredenciais();
    }
    this.slide.slidePrev();
  }

  cadastrarFinal(){
    alert('Seja bem-vindo à comunidade de compras do Ruby!');
  }

  public add(id: number): void {
    const nextId = this.selChips.length + 1;
    const newTag = this.filteredItems[id].tag;
    const newColor = this.filteredItems[id].color;
    this.filteredItems.splice(id, 1);
    this.chipOpts.splice(id, 1);
    this.selChips.push(new Tag({id: nextId, tag: newTag, color: newColor, icon: 'close-circle'}));
  }

  public remove(id: number): void {
    const nextId = this.selChips.length + 1;
    const newTag = this.selChips[id].tag;
    const newColor = this.selChips[id].color;
    this.selChips.splice(id, 1);
    this.filteredItems.push(new Tag({id: nextId, tag: newTag, color: newColor, icon: 'add-circle'}));
    this.chipOpts.push(new Tag({id: nextId, tag: newTag, color: newColor, icon: 'add-circle'}));
  }

  public filterChips(value) {
    this.assignCopy();
    this.filteredItems = Object.assign([], this.filteredItems).filter(
      item => item.tag.toLowerCase().indexOf(value.toLowerCase()) > -1
    );
  }

  assignCopy() {
    this.filteredItems = Object.assign([], this.chipOpts);
  }

  validarFormCredenciais() {
    alert("cred ???");
  }

  validarFormInfos() {
    alert("infs ???");
  }

}
