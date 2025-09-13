import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { CartList } from '../../service/cart-list';
import { ProductsApi } from '../../service/products-api';


declare const Swal: any;

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, NgFor],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css']
})
export class Homepage {
  constructor(private cartList:CartList,private productsApi:ProductsApi) {
    this.startAutoSlide();
  }
  async ngOnInit(){
    this.apiProducts = await this.productsApi.getApiProduct();
  }
  banners = [
    { image: 'https://specphone.com/web/wp-content/uploads/2016/08/Samsung-Banner-Huge.jpg'},
    { image: 'https://th.bing.com/th/id/R.7d34a308bc77cdbf46b21fe3ab5a98fb?rik=SrQmYcpIzq7aPA&riu=http%3a%2f%2fwww.oppo.com%2fcontent%2fdam%2foppo%2fcommon%2fmkt%2fv2-2%2foppo-find-x3-series%2ftop-banner%2fSC-Bundle-KV_Web-Banner-2880x1440.jpg&ehk=4MhBuA7fNwJJrIYqFVqGk6na6xdyJXB9Mo%2fGJabo2RM%3d&risl=&pid=ImgRaw&r=0' },
    { image: 'https://www.marketing91.com/wp-content/uploads/2016/08/Oppo-logo.jpg'}
  ];

  currentIndex = 0;
  intervalId: any;



  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 4000); // slide every 4s
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.banners.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.banners.length) % this.banners.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }
  apiProducts: any[] = [];
  products: any[] = [
    {
      id: 10,

      name: "IPHONOppo Pad SE 2025 11″ SIM+WifiE13PRO",
      description: "THE BEST PHONE IN THE WORLD",
      price: 129.99,
      imageUrl: "https://angkormeas.com/wp-content/uploads/2025/07/Oppo-Reno-14-Pro-5G-1-600x600.jpg?v=1753078528"
    },
    {
      id: 20,

      name: "Oppo A5 2025 128G+12G (In Stock)",
      description: "THE BEST PHONE IN THE WORLD",
      price: 139.99,
      imageUrl: "https://angkormeas.com/wp-content/uploads/2025/07/Oppo-Pad-SE-2025-600x600.jpg?v=1752988709"
    },
    {
      id: 30,

      name: "OPPO Reno13 Pro 5G 512G|12+12G",
      description: "THE BEST PHONE IN THE WORLD",
      price: 149.99,
      imageUrl: "https://angkormeas.com/wp-content/uploads/2025/06/Oppo-A5-2025-600x600.jpg?v=1749105537"
    },
    {
      id: 40,

      name: "OPPO Reno14F 5G (Free VIP Gift)",
      description: "THE BEST PHONE IN THE WORLD",
      price: 159.99,
      imageUrl: "https://angkormeas.com/wp-content/uploads/2025/02/OPPO-Reno13-Pro-5G-1-600x600.jpg?v=1739614365"
    }
  ];
  count = 0;
  showBtn = false;

  



  // clearAllOrders() {
  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You won't be able to revert this!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonColor: "#3085d6",
  //     cancelButtonColor: "#d33",
  //     confirmButtonText: "Yes, delete it!"
  //   }).then((result: any) => {
  //     if (result.isConfirmed) {
  //       this.showBtn = false;
  //       this.products.forEach(product => {
  //         product.count = 0;
  //       });
  //       Swal.fire({
  //         title: "Deleted!",
  //         text: "Your file has been deleted.",
  //         icon: "success"
  //       });
  //     }
  //   });
  // }

  onAdd(item: any) {
    // Play sound on button click
    // this.clickSound.play().catch((e) => {
    //   console.error("Failed to play sound:", e);
    // });
    this.cartList.getCart(item);

    Swal.fire({
      toast: true,
      position: 'top',
      icon: 'success',
      title: `បានទិញ ${item.name} `,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  }
}
