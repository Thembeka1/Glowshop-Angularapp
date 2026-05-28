import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products = [

    {
      id: 1,
      name: 'Lipstick',
      price: 120,
      image: 'https://i.pinimg.com/1200x/2d/1d/7b/2d1d7bb2649b41a9b1be3debf278b2e5.jpg'
    },

    {
      id: 2,
      name: 'Foundation',
      price: 220,
      image: 'https://i.pinimg.com/1200x/a5/03/d1/a503d13e2f52b20784a73eea16eb7caf.jpg'
    },

    {
      id: 3,
      name: 'Serum',
      price: 350,
      image: 'https://i.pinimg.com/1200x/51/a2/f0/51a2f047f3bf72f567df1c99719ad20f.jpg'
    },

    {
      id: 4,
      name: 'Eyeliner',
      price: 150,
      image: 'https://i.pinimg.com/736x/f7/31/b5/f731b5bf7b44c713ea021d75b9dc21cc.jpg'
    },

    {
      id: 5,
      name: 'Face Cream',
      price: 450,
      image: 'https://i.pinimg.com/736x/36/2b/4f/362b4f47a185570e85c52a46e30fda45.jpg'
    },


    {
      id: 6,
      name: 'Glow Serum',
      price: 350,
      image: 'https://i.pinimg.com/736x/98/0d/48/980d48d5854cb41adcfc9972c42b1d6a.jpg'
    },


  ];

  getProducts(){

    return this.products;

  }

}