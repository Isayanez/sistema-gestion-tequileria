import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Client } from '../clients/entities/client.entity.js';
import { Product } from '../products/entities/product.entity.js';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async runSeed() {
    const products = [
      {
        nombre: 'Tequila Blanco',
        precio: 350,
        stock: 50,
        image: 'images/tequilas/tequila-blanco.jpg',
      },
      {
        nombre: 'Tequila Reposado',
        precio: 450,
        stock: 40,
        image: 'images/tequilas/tequila-reposado.jpg',
      },
      {
        nombre: 'Tequila Añejo',
        precio: 650,
        stock: 30,
        image: 'images/tequilas/tequila-anejo.jpg',
      },
      {
        nombre: 'Tequila Extra Añejo',
        precio: 900,
        stock: 20,
        image: 'images/tequilas/tequila-reposado-2.jpg',
      },
      {
        nombre: 'Tequila Cristalino',
        precio: 550,
        stock: 35,
        image: 'images/tequilas/tequila-blanco-2.jpg',
      },
      {
        nombre: 'Mezcal Artesanal',
        precio: 480,
        stock: 25,
        image: 'images/tequilas/mezcal.jpg',
      },
      {
        nombre: 'Tequila Don Julio Blanco',
        precio: 720,
        stock: 18,
        image: 'images/tequilas/tequila-donjulio.jpg',
      },
      {
        nombre: 'Tequila Altos Plata',
        precio: 380,
        stock: 45,
        image: 'images/tequilas/tequila-altos.png',
      },
      {
        nombre: 'Tequila Orgánico',
        precio: 600,
        stock: 22,
        image: 'images/tequilas/tequila-agave.jpg',
      },
      {
        nombre: 'Tequila Joven',
        precio: 320,
        stock: 60,
        image: 'images/tequilas/tequila-trio.jpg',
      },
    ];

    const clients = [
      {
        nombre: 'Cliente Demo 1',
        puntos_fidelidad: 10,
      },
      {
        nombre: 'Cliente Demo 2',
        puntos_fidelidad: 20,
      },
    ];

    for (const product of products) {
      const exists = await this.productRepository.findOne({
        where: {
          nombre: product.nombre,
        },
      });

      if (!exists) {
        await this.productRepository.save(
          this.productRepository.create(product),
        );
      }
    }

    for (const client of clients) {
      const exists = await this.clientRepository.findOne({
        where: {
          nombre: client.nombre,
        },
      });

      if (!exists) {
        await this.clientRepository.save(
          this.clientRepository.create(client),
        );
      }
    }

    return {
      message: 'Seed ejecutado correctamente',
    };
  }
}