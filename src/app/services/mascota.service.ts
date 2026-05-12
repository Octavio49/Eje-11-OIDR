import { Injectable } from '@angular/core';
import { MascotaModel } from '../models/mascota.model';

@Injectable({
    providedIn: 'root',
})
export class MascotaService {

    mascotas: MascotaModel[] = [];
    idContador = 0;

    constructor() {
        this.mascotas = [
            { id: 1, nombre: "Alfonso", edad: 13 },
            { id: 2, nombre: "Chiwis", edad: 2 },
            { id: 3, nombre: "Pluto", edad: 6 }
        ]
        this.idContador = 3;
    }

    save(mascotaNueva: MascotaModel) {
        mascotaNueva.id = ++this.idContador  // primero incrementa, luego asigna
        this.mascotas.push(mascotaNueva)
    }

    findOneById(id: number): MascotaModel | undefined {
        return this.mascotas.find(mascota => mascota.id === id)
    }

    update(id: number, mascota: MascotaModel) {
        const masc = this.findOneById(id)
        if (masc) {
            masc.nombre = mascota.nombre
            masc.edad = mascota.edad
        }
    }

    findAll() {
        return this.mascotas;
    }

    delete(id: number) {
        this.mascotas = this.mascotas.filter(mascota => mascota.id !== id);
    }

}