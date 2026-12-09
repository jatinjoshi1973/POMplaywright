# SauceDemo Core E-commerce Test Plan

## Application Overview

Five core end-user operations for SauceDemo (Swag Labs): sign in, browse and sort products, manage the cart, complete checkout, and log out. The login, inventory, cart, checkout, and confirmation flows were explored interactively using the standard_user demo account. Logout was included as a core scenario but could not be visually verified because the UI snapshot was denied.

## Test Scenarios

### 1. Core e-commerce operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with a standard demo account

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/ and verify the Login form is displayed.
    - expect: Username and Password fields and a Login button are visible.
  2. Enter standard_user as the username and secret_sauce as the password, then submit Login.
    - expect: Navigation to /inventory.html succeeds.
    - expect: The Products inventory is shown.

#### 1.2. Browse products and sort by ascending price

**File:** `tests/saucedemo/product-browsing.spec.ts`

**Steps:**
  1. Sign in with standard_user / secret_sauce and open the inventory.
    - expect: The Products page lists six products.
  2. Choose Price (low to high) from Sort products.
    - expect: The selected sort option is Price (low to high).
    - expect: The first product is Sauce Labs Onesie ($7.99), followed by Sauce Labs Bike Light ($9.99), and the last product is Sauce Labs Fleece Jacket ($49.99).

#### 1.3. Add a product to the cart and remove it

**File:** `tests/saucedemo/cart.spec.ts`

**Steps:**
  1. Sign in and add Sauce Labs Backpack to the cart from Products.
    - expect: The cart indicator shows 1 item.
  2. Open the cart and inspect its contents.
    - expect: Your Cart is displayed with quantity 1 and Sauce Labs Backpack ($29.99).
    - expect: Remove and Checkout actions are available.
  3. Click Remove for Sauce Labs Backpack.
    - expect: The cart no longer lists Sauce Labs Backpack.
    - expect: The cart is empty and its item indicator is cleared.

#### 1.4. Complete a purchase through checkout

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form is shown with First Name, Last Name, and Zip/Postal Code fields.
  2. Enter sample customer details and select Continue.
    - expect: Checkout: Overview shows Sauce Labs Backpack, item total $29.99, tax $2.40, and total $32.39.
  3. Select Finish.
    - expect: Checkout: Complete! is displayed with the heading Thank you for your order!
    - expect: The order-dispatched confirmation text is shown.
    - expect: The cart is empty.

#### 1.5. Log out and return to the login page

**File:** `tests/saucedemo/logout.spec.ts`

**Steps:**
  1. Sign in, open the navigation menu, and choose Logout.
    - expect: The session ends and the login page is displayed.
    - expect: The Username field and Login button are visible.
