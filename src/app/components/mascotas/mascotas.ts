import { Component, OnInit } from "@angular/core";
import { MascotaModel } from "../../models/mascota.model";
import { MascotaService } from "../../services/mascota.service";
import { FormsModule } from "@angular/forms";


@Component({
  selector: 'app-mascotas',
  imports: [FormsModule],
  templateUrl: './mascotas.html',
  styleUrl: './mascotas.css',
})

export class Mascotas implements OnInit {

  mascotas: MascotaModel[] = [];

  mascota: MascotaModel = {
    id: 0,
    nombre: "",
    edad: 0
  }

  enEdicion = false;

  constructor(private masServ: MascotaService) { }

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.mascotas = this.masServ.findAll();
  }

  guardar() {
    if (this.enEdicion) {
      this.actualizar();
    } else {
      this.masServ.save(this.mascota);
    }
    this.limpiar();
  }

  actualizar() {
    this.masServ.update(this.mascota.id, this.mascota);
    this.limpiar();
  }

  eliminar(id: number) {
    this.masServ.delete(id);
    this.listar(); 
  }

  editar(mascota: MascotaModel) {
    this.mascota = { ...mascota };
    this.enEdicion = true;
  }

  limpiar() {
    this.mascota = { id: 0, nombre: "", edad: 0 };
    this.enEdicion = false;
  }
}