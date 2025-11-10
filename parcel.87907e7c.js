const $app=document.getElementById("app"),API="https://api.escuelajs.co/api/products?offset=0&limit=10",main=async()=>{let t=await fetch("https://api.escuelajs.co/api/products?offset=0&limit=10"),a=await t.json(),e=a?.map(t=>`
      <article class="Card">
      <img src="${t.images[0]}">
      <h2>
        ${t.title} <small>$${t.price}</small>
      </h2>
      </article>
    `).join(""),i=document.createElement("section");i.classList.add("items"),i.innerHtml=e,$app.appendChild(i)};main();
//# sourceMappingURL=parcel.87907e7c.js.map
