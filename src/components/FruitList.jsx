import './FruitList.css';

const fruits = [
{id:'strawberry' , name:'Strawberry 🍓'},
{id:'blueberry' , name:'Blueberry 🫐'},    
{id:'peach' , name:'Peach 🍑' },
{id:'kiwi' , name:'Kiwi 🥝'},
{id:'cherry' , name:'Cherry 🍒'},
];

function FruitList() {
return (
  <ul>
    {fruits.map(fruit => (
     <li key={fruit.id} id={fruit.id}>{fruit.name}</li>   
    ))}
  </ul>  
);    
}

export default FruitList;