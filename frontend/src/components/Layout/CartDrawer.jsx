import { IoMdClose } from "react-icons/io";
import CartContents from "../Cart/CartContents";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const navigate = useNavigate();
  const { userInfo, guestId } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);
  const userId = userInfo ? userInfo._id : null;

  const handleCheckout = () => {
    toggleCartDrawer();
    if (!userInfo) {
      navigate("/login?redirect=checkout");
    } else {
      navigate("/checkout");
    }
  };

  return (
    <>
      <div
        className={`fixed top-0 right-0 w-[90%] sm:w-1/2 md:w-[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        } `}
      >
        {/* close button  */}
        <div className="flex justify-end p-4">
          <button onClick={toggleCartDrawer} className="cursor-pointer">
            <IoMdClose className="size-6 text-gray-600" />
          </button>
        </div>

        {/* cart content  */}
        <div className="flex-grow p-4 overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
          {cart && cart?.products?.length > 0 ? (
            <CartContents cart={cart} userId={userId} guestId={guestId} />
          ) : (
            <p className="text-gray-600">Your cart is empty</p>
          )}
        </div>

        {/* cheakout button fixed in the bottom */}
        <div className="sticky p-4 bg-white bottom-0">
          {cart && cart?.products?.length > 0 && (
            <>
              <button
                onClick={handleCheckout}
                className="w-full bg-black rounded-lg text-white py-3 font-semibold hover:bg-zinc-800 transition cursor-pointer"
              >
                Checkout
              </button>
              <p className="text-sm tracking-tighter text-gray-500 mt-2 text-center">
                Shipping, taxes and discount codes calculated at checkout.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
