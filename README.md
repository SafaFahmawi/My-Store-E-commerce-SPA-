# MyStore - Angular E-Commerce Single Page Application (SPA)

**MyStore** is a feature-rich, dynamic e-commerce web application built using the Angular framework. It provides users with a seamless shopping experience, from browsing a curated product catalog to managing a shopping cart and completing a secure checkout process. This project was developed as part of the Udacity Frontend Web Developer Nanodegree to demonstrate mastery of Angular components, services, routing, and data flow.

---

## 🌟 Project Description & Key Functions

The application simulates a real-world online store with the following core functionalities:

1.  **Product Catalog:**
    * Fetches product data (names, prices, descriptions, and images) from a local `data.json` file using Angular's `HttpClient`.
    * Displays products in a clean, responsive grid using the `*ngFor` directive.
2.  **Product Details View:**
    * Dynamic routing allows users to click on any product to view its full details on a dedicated page.
3.  **Advanced Shopping Cart:**
    * Users can add products to their cart with custom quantities.
    * Real-time calculation of the total order cost.
    * Ability to modify quantities or remove items directly from the cart page.
4.  **Secure Checkout Form:**
    * A controlled form using `ngModel` for data binding.
    * **Input Validation:** Ensures the customer's name and address meet minimum length requirements before allowing submission.
5.  **Order Confirmation:**
    * Upon successful checkout, users are redirected to a "Success" page that displays a personalized thank-you message with the order total.

---

## 🚀 Installation and Launch Instructions

To get the project up and running on your local machine, follow these steps:

### Prerequisites
* Ensure you have **Node.js** and **npm** installed.
* Install the **Angular CLI** globally: `npm install -g @angular/cli`.

### Setup Steps
1.  **Clone the Repository:**
    ```bash
    git clone <your-repository-url>
    cd My-Store-E-commerce-SPA--main
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Run the Application:**
    ```bash
    ng serve
    ```

4.  **View in Browser:**
    Open your browser and navigate to `http://localhost:4200/`.

---

## 🧪 Testing

The application includes a comprehensive test suite to ensure code quality and functional integrity.

* **Unit Tests (Vitest):** To run the unit tests for components and services, use:
    ```bash
    ng test
    ```
* **E2E Tests:** (Optional) If an E2E framework is configured:
    ```bash
    ng e2e
    ```

---

## 🏗️ Technical Implementation

### 1. Components & Hierarchy
The app follows a logical component tree. 
* **Parent-Child Communication:** Uses `@Input` to pass product data from `ProductListComponent` to `ProductItemComponent`.
* **Event Binding:** Responds to user clicks and inputs using Angular event bindings and `EventEmitter`.

### 2. Data Flow & Models
* **Custom Models:** Strictly typed TypeScript interfaces (`Product` and `CartItem`) define the data structure.
* **Service-Based Sharing:** A global `CartService` facilitates data sharing between sibling components (Product List, Product Details, and Cart) without reloading the page.

### 3. Forms & Validation
* **ngModel:** Used for two-way data binding in form elements.
* **ngModelChange:** Implemented to listen and react to user input changes dynamically.
* **Validation:** Client-side validation prevents submission of incomplete or incorrect user data.

### 4. Routing
* **AppRoutingModule:** Configured with paths for Home, Cart, Product Details, and Success pages.
* **Navigation:** Uses `routerLink` and `<router-outlet>` to ensure a true SPA experience without page refreshes.

---

## 🎨 Style Guide compliance

This project adheres to the **Udacity Full Stack javaScript Nanodegree**. The code is clean, organized, and free from syntax errors. CSS/SCSS is used to provide a modern and intuitive user interface.

---

## 🛠️ Resources & Assets
* **Data Source:** `src/data.json`
* **Framework:** Angular CLI  : v21.2.6 (Standalone Components & Signals)
                 Angular      : v21.2.7
* **Test Runner:** Vitest : v4.1.2 
* **Typescript:** Typescript : v5.9.3       