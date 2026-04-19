import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/product';
import { Product } from '../../models/product';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  private productsService = inject(ProductsService);

  products: Product[] = [];

  newProduct = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: 'bebida',
    url_imagen: ''
  };

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productsService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (e) => {
        console.error('Error al cargar productos', e);

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudieron cargar los productos'
        });
      }
    });
  }

  deleteProduct(id: number) {

    Swal.fire({
      title: '¿Eliminar producto?',
      text: 'No podrás recuperar este registro',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d33'
    }).then((result) => {

      if (result.isConfirmed) {

        this.productsService.deleteProduct(id).subscribe({
          next: () => {

            this.loadProducts();

            Swal.fire({
              icon: 'success',
              title: 'Eliminado',
              text: 'Producto eliminado correctamente',
              timer: 1800,
              showConfirmButton: false
            });

          },

          error: (err) => {
            console.error(err);

            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No se pudo eliminar el producto'
            });
          }
        });

      }

    });

  }

  saveProduct() {

    if (!this.newProduct.nombre || this.newProduct.precio <= 0) {

      Swal.fire({
        icon: 'warning',
        title: 'Datos incompletos',
        text: 'Ingresa nombre y precio válido'
      });

      return;
    }

    this.productsService.saveProduct(this.newProduct).subscribe({

      next: () => {

        this.loadProducts();

        Swal.fire({
          icon: 'success',
          title: 'Guardado',
          text: 'Producto agregado correctamente',
          timer: 1800,
          showConfirmButton: false
        });

        this.newProduct = {
          nombre: '',
          descripcion: '',
          precio: 0,
          categoria: 'bebida',
          url_imagen: ''
        };
      },

      error: (err) => {
        console.error(err);

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo guardar el producto'
        });
      }

    });

  }

}