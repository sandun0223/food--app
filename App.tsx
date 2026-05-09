import { useState } from "react";

function App() {
  const [page, setPage] = useState("register");
  const [cart, setCart] = useState<string[]>([]);
  const [filter, setFilter] = useState("All");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [burgerQty, setBurgerQty] = useState(1);
  const [pizzaQty, setPizzaQty] = useState(1);
  const [riceQty, setRiceQty] = useState(1);

  const addToCart = (item: string, qty: number) => {
    let newCart = [...cart];

    for (let i = 0; i < qty; i++) {
      newCart.push(item);
    }

    setCart(newCart);
  };

  const registerUser = () => {
    if (name === "" || email === "" || password === "") {
      alert("Please Fill All Fields");
      return;
    }

    alert("Register Successful!");
    setPage("login");
  };

  const burgerCount = cart.filter((item) => item === "Burger").length;
  const pizzaCount = cart.filter((item) => item === "Pizza").length;
  const riceCount = cart.filter((item) => item === "Fried Rice").length;

  const total =
    burgerCount * 1200 +
    pizzaCount * 2500 +
    riceCount * 1800;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#fbc2eb,#a6c1ee,#fddb92,#d4fc79,#96e6a1)",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div style={{ maxWidth: "420px", margin: "auto" }}>

        {/* HEADER */}
        <div
          style={{
            background:
              "linear-gradient(135deg,#ffb347,#ffd56b,#ffe89a)",
            padding: "28px",
            borderRadius: "24px",
            color: "#222",
            textAlign: "center",
            marginBottom: "20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          }}
        >
          <h1
            style={{
              margin: "0",
              fontSize: "32px",
              fontWeight: "bold",
              letterSpacing: "1px",
              color: "#111",
            }}
          >
            🍔 FoodHub
          </h1>

          <p
            style={{
              marginTop: "8px",
              fontSize: "14px",
              color: "#444",
            }}
          >
            Delicious Food Delivered Fast
          </p>
        </div>

        {/* REGISTER */}
        {page === "register" && (
          <div className="card">
            <h2>Register</h2>

            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={registerUser}>
              Register
            </button>

            <button
              style={{ background: "gray" }}
              onClick={() => setPage("login")}
            >
              Login
            </button>
          </div>
        )}

        {/* LOGIN */}
        {page === "login" && (
          <div className="card">
            <h2>Login</h2>

            <input placeholder="Email" />
            <input type="password" placeholder="Password" />

            <button onClick={() => setPage("menu")}>
              Login
            </button>

            <button
              style={{ background: "gray" }}
              onClick={() => setPage("register")}
            >
              Back
            </button>
          </div>
        )}

        {/* MENU */}
        {page === "menu" && (
          <div className="card">
            <h2>Food Menu</h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Burger</option>
              <option>Pizza</option>
              <option>Fried Rice</option>
            </select>

            {(filter === "All" || filter === "Burger") && (
              <div className="food">
                <h3>Burger - Rs.1200</h3>

                <input
                  type="number"
                  min="1"
                  value={burgerQty}
                  onChange={(e) =>
                    setBurgerQty(Number(e.target.value))
                  }
                />

                <button
                  onClick={() =>
                    addToCart("Burger", burgerQty)
                  }
                >
                  Add
                </button>
              </div>
            )}

            {(filter === "All" || filter === "Pizza") && (
              <div className="food">
                <h3>Pizza - Rs.2500</h3>

                <input
                  type="number"
                  min="1"
                  value={pizzaQty}
                  onChange={(e) =>
                    setPizzaQty(Number(e.target.value))
                  }
                />

                <button
                  onClick={() =>
                    addToCart("Pizza", pizzaQty)
                  }
                >
                  Add
                </button>
              </div>
            )}

            {(filter === "All" || filter === "Fried Rice") && (
              <div className="food">
                <h3>Fried Rice - Rs.1800</h3>

                <input
                  type="number"
                  min="1"
                  value={riceQty}
                  onChange={(e) =>
                    setRiceQty(Number(e.target.value))
                  }
                />

                <button
                  onClick={() =>
                    addToCart("Fried Rice", riceQty)
                  }
                >
                  Add
                </button>
              </div>
            )}

            <button onClick={() => setPage("cart")}>
              My Cart ({cart.length})
            </button>

            <button
              style={{ background: "gray" }}
              onClick={() => setPage("register")}
            >
              Logout
            </button>
          </div>
        )}

        {/* CART */}
        {page === "cart" && (
          <div className="card">
            <h2>My Cart</h2>

            {cart.length === 0 ? (
              <p>Cart Empty</p>
            ) : (
              <>
                {burgerCount > 0 && (
                  <p>Burger x {burgerCount}</p>
                )}

                {pizzaCount > 0 && (
                  <p>Pizza x {pizzaCount}</p>
                )}

                {riceCount > 0 && (
                  <p>Fried Rice x {riceCount}</p>
                )}

                <h3>Total Rs.{total}</h3>
              </>
            )}

            <button onClick={() => setPage("payment")}>
              Checkout
            </button>

            <button
              style={{ background: "gray" }}
              onClick={() => setPage("menu")}
            >
              Back
            </button>
          </div>
        )}

        {/* PAYMENT */}
        {page === "payment" && (
          <div className="card">
            <h2>Card Payment</h2>

            <input placeholder="Card Name" />
            <input placeholder="Card Number" />
            <input placeholder="MM/YY" />
            <input placeholder="CVV" />

            <button
              onClick={() => {
                alert("Payment Successful!");
                setCart([]);
                setPage("menu");
              }}
            >
              Pay Now
            </button>

            <button
              style={{ background: "gray" }}
              onClick={() => setPage("cart")}
            >
              Back
            </button>
          </div>
        )}
      </div>

      <style>{`
        .card{
          background:white;
          padding:20px;
          border-radius:20px;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
          margin-bottom:20px;
        }

        input,select{
          width:100%;
          padding:12px;
          margin-bottom:10px;
          border-radius:10px;
          border:1px solid #ccc;
        }

        button{
          width:100%;
          padding:12px;
          margin-top:8px;
          border:none;
          border-radius:10px;
          background:#ff512f;
          color:white;
          font-weight:bold;
          cursor:pointer;
        }

        .food{
          background:#fff8db;
          padding:15px;
          border-radius:15px;
          margin-top:10px;
          border:1px solid #ffe066;
        }
      `}</style>
    </div>
  );
}

export default App; 