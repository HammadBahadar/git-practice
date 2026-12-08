# QuickCart: Team Tasks

Team: **Hammad** (developer), **Sara** (developer), **Ali** (team lead / reviewer)

Rules:
1. Never push directly to `main`.
2. One task = one branch = one Pull Request.
3. Every PR is reviewed before merging.
4. After merge: switch to `main`, pull, delete your branch.

To open the app, double-click `quickcart/index.html`.

---

## Task 1: Add "Clear cart" button (assigned: Hammad)
- Branch name: `feature/clear-cart`
- Add a "Clear cart" button in `index.html` inside the cart section.
- Add a `clearCart()` function in `cart.js` that empties the cart and re-renders it.
- Make at least 2 commits (HTML change, then JS change).
- Open a PR. Write `Closes #<issue number>` in the description.

## Task 2: Add 10% discount (assigned: Hammad)
- Branch name: `feature/discount`
- In `getShipping()` in `cart.js`, change shipping to `3` (management decided shipping is cheaper with the discount).
- In `getTotal()`, apply 10% off the subtotal before adding shipping.
- ⚠️ Sara is also working on shipping at the same time. Watch out!

## Task 3: Free shipping (assigned: Sara)
- Branch: `feature/free-shipping` (already pushed by Sara)
- Makes shipping free.

## Task 4: Hotfix (will be announced by Ali)
