import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';
import { OrderService } from '../../services/order';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  items: Product[] = this.cartService.getCart();

  pickupDate: string = '';
  nombreCliente: string = '';

  remove(index: number) {

    this.cartService.removeFromCart(index);
    this.items = this.cartService.getCart();

    Swal.fire({
      icon: 'success',
      title: 'Producto eliminado',
      timer: 1200,
      showConfirmButton: false
    });

  }

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  checkout() {

    if (this.items.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Carrito vacío',
        text: 'Agrega productos antes de continuar'
      });
      return;
    }

    if (!this.nombreCliente || !this.pickupDate) {
      Swal.fire({
        icon: 'warning',
        title: 'Faltan datos',
        text: 'Completa tu nombre y fecha de entrega'
      });
      return;
    }

    const pedidoAEnviar = {
      fecha: this.pickupDate,
      nombre_cliente: this.nombreCliente
    };

    this.orderService.addOrder(pedidoAEnviar).subscribe({

      next: () => {

        Swal.fire({
          icon: 'success',
          title: 'Pedido registrado',
          text: '¡Gracias ' + this.nombreCliente + '!',
          timer: 1800,
          showConfirmButton: false
        });

        this.cartService.clearCart();
        this.items = [];

        this.router.navigate(['/history']);
      },

      error: (err) => {
        console.error(err);

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No pudimos conectar con la cafetería'
        });
      }

    });

  }

}