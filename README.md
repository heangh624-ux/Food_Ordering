### ១. តើ Props និង State ខុសគ្នាដូចម្តេច?

- **Props (Properties):** ជាទិន្នន័យ ឬ function ដែល Component មេ (Parent) បញ្ជូនចុះទៅឱ្យ Component កូន (Child) ហើយមានលក្ខណៈ **Read-only** (Component កូនមិនត្រូវកែប្រែ Props ដោយផ្ទាល់ទេ)។
- **State:** ជាទិន្នន័យដែលគ្រប់គ្រងនៅខាងក្នុង Component ដោយប្រើ `useState` ដែលអាចផ្លាស់ប្តូរបានតាមពេលវេលា (ដូចជា `cartItems`, `searchTerm`, `orders`, `ratings`) ហើយរាល់ពេល State ផ្លាស់ប្តូរ React នឹង Render UI ឡើងវិញដោយស្វ័យប្រវត្តិ។

### ២. តើអ្នកបញ្ជូន onAddToCart ពី Parent ទៅ FoodCard ដោយរបៀបណា?

យើងបង្កើត function `handleAddToCart` នៅក្នុង Parent Component (`App.jsx`) រួចបញ្ជូនតាម Props ទៅ `FoodMenu` ហើយ `FoodMenu` បញ្ជូនបន្តទៅឱ្យ `FoodCard` ដើម្បីហៅប្រើពេលអ្នកប្រើប្រាស់ចុចប៊ូតុង **Add to Cart**៖

```jsx
// ក្នុង App.jsx
<FoodMenu foods="{filteredFoods}" onAddToCart="{handleAddToCart}"/>

// ក្នុង FoodMenu.jsx
<FoodCard food="{food}" onAddToCart="{onAddToCart}"/>

// ក្នុង FoodCard.jsx
<button type="button" onClick={() => onAddToCart(food)}>
  Add to Cart
</button>
```

### ៣. តើអ្នកគណនា Subtotal និង Grand Total ដោយរបៀបណា?

យើងប្រើ Array method `.reduce()` លើ `cartItems` ដើម្បីគណនាតម្លៃភ្លាមៗរាល់ពេល `cartItems` មានការផ្លាស់ប្តូរ៖

```javascript
const subtotal = cartItems.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0,
);
const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0; // ឧ. $1.00
const grandTotal = subtotal + deliveryFee;
```

### ៤. ហេតុអ្វីបានជាត្រូវប្រើ Controlled Components ក្នុង Checkout Form?

- តម្លៃរបស់ Input នីមួយៗ (`customerName`, `phoneNumber`, `deliveryAddress`, `paymentMethod`, `orderNote`) ត្រូវបានភ្ជាប់ជាមួយ React State (`value` និង `onChange`)។
- វាជួយឱ្យយើង **Validate** ទិន្នន័យមុនពេល Submit បង្ហាញ **Error Message** នៅក្រោម Field ដែលមិនត្រឹមត្រូវ និង **Reset Form** ទៅតម្លៃដើមវិញបានយ៉ាងងាយស្រួលក្រោយបញ្ជាទិញជោគជ័យ។

### ៥. តើអ្នកធ្វើ Validation លើ Phone Number ដូចម្តេច?

យើងសម្អាតយកតែតួលេខ (`replace(/\D/g, "")`) រួចពិនិត្យថាមានបញ្ចូលឬអត់ និងពិនិត្យប្រវែងខ្ទង់លេខ (ពី **8 ទៅ 15 ខ្ទង់**)៖

```javascript
const digitsOnlyPhone = customerInfo.phoneNumber.replace(/\D/g, "");

if (!customerInfo.phoneNumber.trim()) {
  errors.phoneNumber = "Phone number is required.";
} else if (digitsOnlyPhone.length < 8 || digitsOnlyPhone.length > 15) {
  errors.phoneNumber = "Enter a valid phone number (8–15 digits).";
}
```

### ៦. តើ useEffect អាចប្រើសម្រាប់ LocalStorage ដោយរបៀបណា?

- យើងប្រើ `useEffect` ដើម្បី **រក្សាទុក (Save)** ទិន្នន័យចូល `localStorage` រាល់ពេល `cartItems`, `orders` ឬ `ratings` ផ្លាស់ប្តូរ។
- នៅពេលបើកកម្មវិធី ឬ Refresh Browser ឡើងវិញ យើង **Load** ទិន្នន័យចាស់ពី `localStorage` តាមរយៈ initializer function ក្នុង `useState` (`loadFromStorage(...)`)។

```javascript
useEffect(() => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}, [cartItems]);
```

### ៧. តើអ្នកធ្វើឱ្យ Cart និង Navbar បង្ហាញចំនួនម្ហូបថ្មីភ្លាមៗដោយរបៀបណា?

- State `cartItems` ត្រូវបានលើកទៅទុកនៅ **Parent Component (`App.jsx`)**។
- យើងគណនា `totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0)` រួចបញ្ជូនទៅទាំង `Navbar` (`totalItems={totalQuantity}`) និង `ShoppingCart` តាម **Props**។
- ដូច្នេះ រាល់ពេល Add to Cart, បង្កើន (`+`), បន្ថយ (`-`) ឬ Remove ម្ហូប `cartItems` ផ្លាស់ប្តូរ React នឹង Update ទាំង Navbar និង ShoppingCart ភ្លាមៗ។

# Food_Ordering

food store
