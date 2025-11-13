Basic SetUp
1. Created vite project using the command npm create vite@latest project
2. Installed tailwind and configured it in vite.config pluggins


Components
6. App.jsx
This is the main component.
All the components are sending data to this app.jsx and then this sends to the main.jsx and then sends to the server.
API call runs when the page loads and it recieves array of products.
Initially all products are displayed so the filtered and products both the arrays store same objects.
Then it calls navbar
onsearch function is sent to navbar

1. Navbar.jsx
I have used this to display the header of the web store including the search box
The same function from the app.jsx is sent to searchbar

2. SearchBar.jsx
I have used to display the searchbox. It also has the logic to filter the products based on the search of the user

Whaatever is searched in searchbox goes to handleChange() and then again app.jsx is called .
Now app.jsx will send array of filtered products to the productgrid



3. ProductGrid.jsx
It displays all the products of the web store.
ProductGrid takes an array of products as argument.
Each product of the array is an object that contains informations like product image, name, price etc.
If length of the array is 0 then it means that there are no products 
Else{
    each product of products array is send as argument to productcard so that a card can be creaed and displayed.
}

4. ProductCard.jsx
This is used to display separate products in separate cards;
The productcard function takes an item and then creates a card for this.
item is the object of one complete product which is fetched from the api.
in card:--- item.image, item.tite, item.price are used to display the image, its title and price;


5. Footer.jsx
It is for the footer of the website
