import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products = [

    // ================= LIPS =================
    {
      id: 1,
      name: 'Matte Velvet Lipstick',
      description: 'Long-lasting matte finish lipstick',
      category: 'lips',
      price: 180,
      image: 'https://i.pinimg.com/1200x/31/90/16/319016c8c529b383847a1a6d7ecf240b.jpg'
    },
    {
      id: 2,
      name: 'Classic Red Lipstick',
      description: 'Bold red lipstick for everyday glam',
      category: 'lips',
      price: 160,
      image: 'https://i.pinimg.com/736x/49/a4/db/49a4db7d9ff638f792a610cfbf3f0df1.jpg'
    },
    {
      id: 3,
      name: 'Nude Cream Lipstick',
      description: 'Soft nude tone for natural look',
      category: 'lips',
      price: 150,
      image: 'https://i.pinimg.com/1200x/e0/d5/69/e0d569fdb5fa678494dee467cd049a22.jpg'
    },
    {
      id: 4,
      name: 'Shiny Lip Gloss',
      description: 'Glossy shine with hydration',
      category: 'lips',
      price: 120,
      image: 'https://i.pinimg.com/1200x/aa/4a/7b/aa4a7b3d441f935a1d5aec576aaec649.jpg'
    },
    {
      id: 5,
      name: 'Pink Gloss Oil',
      description: 'Hydrating tinted lip oil',
      category: 'lips',
      price: 140,
      image: 'https://i.pinimg.com/736x/3f/6c/a4/3f6ca4055a30ec75ca34e1fce85282b6.jpg'
    },
    {
      id: 6,
      name: 'Plumping Lip Gloss',
      description: 'Volume boost glossy lips',
      category: 'lips',
      price: 170,
      image: 'https://i.pinimg.com/736x/71/fb/8b/71fb8b20acbbc8f99fdb53608b6a3c57.jpg'
    },

    // ================= FACE =================
    {
      id: 7,
      name: 'Liquid Foundation',
      description: 'Lightweight full coverage foundation',
      category: 'face',
      price: 320,
      image: 'https://i.pinimg.com/736x/6b/dd/57/6bdd57617c29a40a96393022f19161e8.jpg'
    },
    {
      id: 8,
      name: 'Matte Foundation',
      description: 'Oil-control matte finish foundation',
      category: 'face',
      price: 350,
      image: 'https://i.pinimg.com/1200x/11/6b/7e/116b7e6ae30e5c35960fc9969f23ac0b.jpg'
    },
    {
      id: 9,
      name: 'Glow Foundation',
      description: 'Radiant glow skin foundation',
      category: 'face',
      price: 370,
      image: 'https://i.pinimg.com/736x/21/36/58/213658b8d90bb8bd8aa880214e2d7a73.jpg'
    },
    {
      id: 10,
      name: 'Hydrating Concealer',
      description: 'Covers dark circles smoothly',
      category: 'face',
      price: 180,
      image: 'https://i.pinimg.com/736x/b4/4a/b2/b44ab2765a8b1a76ed95089b9b56cfd5.jpg'
    },
    {
      id: 11,
      name: 'Full Cover Concealer',
      description: 'High coverage concealer',
      category: 'face',
      price: 200,
      image: 'https://i.pinimg.com/736x/d4/a7/a6/d4a7a6452245a6dcc799a70a373acc12.jpg'
    },
    {
      id: 12,
      name: 'Liquid Contour',
      description: 'Define and sculpt your face',
      category: 'face',
      price: 220,
      image: 'https://i.pinimg.com/1200x/da/92/cf/da92cf97bb6d20cf04d0141acbbfe662.jpg'
    },

    // ================= EYES =================
    {
      id: 13,
      name: 'Volume Mascara',
      description: 'Dramatic lash volume mascara',
      category: 'eyes',
      price: 150,
      image: 'https://i.pinimg.com/736x/55/5e/00/555e00e7b1455164522f879611fc0a27.jpg'
    },
    {
      id: 14,
      name: 'Waterproof Mascara',
      description: 'Smudge-proof long wear mascara',
      category: 'eyes',
      price: 180,
      image: 'https://i.pinimg.com/736x/d0/db/46/d0db465b2b710f3f4b5cb3a6ebab0f7f.jpg'
    },
    {
      id: 15,
      name: 'Ultra Black Mascara',
      description: 'Deep black intense lashes',
      category: 'eyes',
      price: 170,
      image: 'https://i.pinimg.com/736x/7c/22/f6/7c22f66827a4f93b58934e8871c00465.jpg'
    },
    {
      id: 16,
      name: 'Nude Eyeshadow Palette',
      description: 'Everyday natural tones palette',
      category: 'eyes',
      price: 250,
      image: 'https://i.pinimg.com/736x/45/d6/c6/45d6c6cee1a038b3249a7c4223f84cb2.jpg'
    },
    {
      id: 17,
      name: 'Smoky Eyes Palette',
      description: 'Bold evening smoky shades',
      category: 'eyes',
      price: 280,
      image: 'https://i.pinimg.com/736x/63/d5/32/63d5323d989f16a7157bdf605aaa3769.jpg'
    },
    {
      id: 18,
      name: 'Pink Glam Palette',
      description: 'Soft pink glam shades',
      category: 'eyes',
      price: 240,
      image: 'https://i.pinimg.com/736x/ec/4d/e5/ec4de51a6fcfd328331e1ac52c7060ac.jpg'
    },
    {
      id: 19,
      name: 'Liquid Eyeliner Black',
      description: 'Precise waterproof eyeliner',
      category: 'eyes',
      price: 130,
      image: 'https://i.pinimg.com/736x/9d/83/41/9d83414763f893350cee4f161c36d27c.jpg'
    },
    {
      id: 20,
      name: 'Brown Eyeliner Pen',
      description: 'Natural soft eyeliner look',
      category: 'eyes',
      price: 130,
      image: 'https://i.pinimg.com/1200x/bd/6e/f4/bd6ef4b7b3ac14ef056a1a0cc5bd57c1.jpg'
    },
    {
      id: 21,
      name: 'White Graphic Liner',
      description: 'Creative bold eye liner',
      category: 'eyes',
      price: 140,
      image: 'https://i.pinimg.com/236x/92/c0/17/92c0174a1fbc044becb83757147054df.jpg'
    },
    {
      id: 22,
      name: 'Pro Makeup Brush Set',
      description: 'Professional 12-piece brush kit',
      category: 'eyes',
      price: 400,
      image: 'https://i.pinimg.com/1200x/40/a0/a9/40a0a9d40300ba74a9701809cc9e5b80.jpg'
    },

    // ================= SKINCARE =================
    {
      id: 23,
      name: 'Hydrating Face Serum',
      description: 'Deep moisture glow serum',
      category: 'skincare',
      price: 300,
      image: 'https://i.pinimg.com/1200x/7c/49/95/7c4995041b40a766dd9642b4f5f070bc.jpg'
    },
    {
      id: 24,
      name: 'Vitamin C Glow Primer',
      description: 'Brightening skin primer',
      category: 'skincare',
      price: 320,
      image: 'https://i.pinimg.com/736x/f0/be/9c/f0be9cccfb90b1c754245409c9211a3a.jpg'
    }

  ];

  getProducts() {
    return this.products;
  }
}