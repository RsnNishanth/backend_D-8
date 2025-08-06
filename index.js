const express=require("express");
const app=new express();

const {PrismaClient}=require("@prisma/client");
const prisma=new PrismaClient();

app.listen(3000,()=>{
    console.log("Server Running at PORT:3000");
    
})

app.use(express.json());

app.get("/products",async(req,res)=>{
    const data= await prisma.product.findMany();
    res.json({products:data});
})

app.get("/products/:id",async(req,res)=>{
    const {id}=req.params;
    const productDetailsData=await prisma.productDetails.findUnique({
        where:{product_id:parseInt(id)}
    });
    res.json({productDetails:productDetailsData});
})

app.post("/product/create",async(req,res)=>{
    const NewData=req.body;
    const {title,price,image_url,rating}=NewData;
    const NewProduct=await prisma.product.create({
            data:{
                title,
                price,
                image_url,
                rating
            }
    });
    res.json({DataAdded:NewProduct});

})

app.post("/product/details",async(req,res)=>{
    const DataDetails=req.body;
    const { product_detail_id,image_url,title,style,price,description,brand,total_reviews,rating ,availability,product_id,  }=DataDetails;
    const Details=await prisma.productDetails.create({
        data:{
        product_detail_id,
        image_url,
        title,
        style,
        price,
        description,
        brand,
        total_reviews,
        rating ,
        availability,
        product_id
        }
    });
    res.json({DataDetail:Details});
    
})

app.post("/product/similar",async(req,res)=>{
    const SimilarDetails=req.body;
    const { image_url,title,style,price,description,brand,total_reviews,rating ,availability,product_id,  }=SimilarDetails;
    const Similar=await prisma.similarProducts.create({
        data:{
        image_url,
        title,
        style,
        price,
        description,
        brand,
        total_reviews,
        rating ,
        availability,
        product_id
        }
    });
    res.json({SimilarDataDetail:Similar});
    
})