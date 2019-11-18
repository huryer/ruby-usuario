import { Component, OnInit } from '@angular/core';

import { DatePipe } from '@angular/common';

import { ViewChild } from '@angular/core';
import { Slides } from 'ionic-angular';
import { Tag } from '../../classes/tag';


@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  providers: [DatePipe],
})

export class CadastroPage implements OnInit {
  constructor(private datePipe: DatePipe) { }

  @ViewChild('slide', {static: false}) slide: Slides;
  todaysDate = new Date();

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

  filterChipsValue = '';

  ngOnInit() {
  }

  getMaxDate() { // TODO
    return this.datePipe.transform(this.todaysDate, 'dd-MM-yyyy');
  }

  next() {
    this.slide.slideNext();
  }

  prev() {
    this.slide.slidePrev();
  }

  cadastrarFinal(){
    alert('Seja bem-vindo à comunidade de compras do Ruby!');
  }

  public add(id: number): void {
    const nextId = this.selChips.length + 1;
    const newTag = this.chipOpts[id].tag;
    const newColor = this.chipOpts[id].color;
    this.chipOpts.splice(id, 1);
    this.selChips.push(new Tag({id: nextId, tag: newTag, color: newColor, icon: 'close-circle'}));
  }

  public remove(id: number): void {
    const nextId = this.selChips.length + 1;
    const newTag = this.selChips[id].tag;
    const newColor = this.selChips[id].color;
    this.selChips.splice(id, 1);
    this.chipOpts.push(new Tag({id: nextId, tag: newTag, color: newColor, icon: 'add-circle'}));
  }

  public filterChips() {
    this.chipOpts = this.chipOpts.filter((currTag) => {
      return currTag.tag.includes(this.filterChipsValue);
    });
  }

}
