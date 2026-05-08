*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:Arial;
}

body{
  background:#f4f4f4;
}

.navbar{
  background:#222;
  color:white;

  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:15px 30px;
}

.navbar ul{
  display:flex;
  list-style:none;
}

.navbar ul li{
  margin-left:20px;
}

.navbar ul li a{
  color:white;
  text-decoration:none;
  transition:0.3s;
}

.navbar ul li a:hover{
  color:orange;
}

.hero{
  text-align:center;
  padding:60px;

  background:linear-gradient(to right,#444,#777);

  color:white;

  animation:slide 2s;
}

.products{
  display:grid;

  grid-template-columns:
  repeat(auto-fit,minmax(220px,1fr));

  gap:20px;

  padding:30px;
}

.card{
  background:white;

  padding:20px;

  border-radius:10px;

  text-align:center;

  transition:0.3s;
}

.card:hover{
  transform:scale(1.05);
}

.card img{
  width:100%;
  height:180px;
  object-fit:cover;
}

button{
  background:#222;
  color:white;

  border:none;

  padding:10px 15px;

  margin-top:10px;

  cursor:pointer;

  border-radius:5px;
}

button:hover{
  background:orange;
}

.content{
  padding:30px;
}

form{
  display:flex;
  flex-direction:column;
  max-width:400px;
}

input,
textarea{
  margin:10px 0;
  padding:10px;
}

table{
  width:100%;
  border-collapse:collapse;
  margin-top:20px;
}

table,
th,
td{
  border:1px solid black;
  padding:10px;
}

footer{
  background:#222;
  color:white;

  text-align:center;

  padding:15px;

  margin-top:30px;
}

@keyframes slide{

  from{
    opacity:0;
    transform:translateY(-30px);
  }

  to{
    opacity:1;
    transform:translateY(0);
  }

}

@media(max-width:768px){

  .navbar{
    flex-direction:column;
  }

  .navbar ul{
    margin-top:10px;
  }

}