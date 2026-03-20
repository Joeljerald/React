function Vegetables(){
    const veg=[{ name: "carrot", color: "orange", price: 30 },
    { name: "potato", color: "brown", price: 20 }
];
return(
    <div>
        <h3>Vegetables</h3>

        {
            veg.map((vege,index)=>(
                <p key={index}>{vege.name}: {vege.color}- ${vege.price}
                </p>
            ))
        }
    </div>
)
}

export default Vegetables;