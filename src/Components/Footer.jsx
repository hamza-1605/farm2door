function Footer() {
  return (
    <>
    <footer className="text-center text-lg-start mt-5">
        <div className="container p-4">
        <div className="row">
            <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="mt-3">Categories</h5>
            <ul className="list-unstyled">
                <li><a href="#">Dairy Products</a></li>
                <li><a href="#">Vegetables & Fruits</a></li>
                <li><a href="#">Red Meat</a></li>
                <li><a href="#">Poultry</a></li>
                <li><a href="#">Seeds</a></li>
                <li><a href="#">Tools</a></li>
                <li><a href="#">Machinery</a></li>
                <li><a href="#">Farming essentials</a></li>
            </ul>
            </div>
            <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="mt-3">Get to know us</h5>
            <ul className="list-unstyled">
                <li><a href="#">Company</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Our Value</a></li>
            </ul>
            </div>
            <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="mt-3">For Consumers</h5>
            <ul className="list-unstyled">
                <li><a href="#">Payments</a></li>
                <li><a href="#">Shipping</a></li>
                <li><a href="#">Product Returns</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Shop Checkout</a></li>
            </ul>
            </div>
        </div>
        <hr />
        {/*
        <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
            <h6 className="d-inline-block me-3">Payment Partners</h6>
            <div className="payment-logos d-inline-block">
                <img src="https://via.placeholder.com/80x30?text=Amazon+Pay" alt="Amazon Pay" />
                <img src="https://via.placeholder.com/80x30?text=MasterCard" alt="MasterCard" />
                <img src="https://via.placeholder.com/80x30?text=PayPal" alt="PayPal" />
                <img src="https://via.placeholder.com/80x30?text=Visa" alt="Visa" />
            </div>
            </div>
            <div className="col-md-6 text-md-end">
            <h6 className="d-inline-block me-3">Get deliveries with FreshCart</h6>
            <div className="app-store-buttons d-inline-block">
                <a href="#"><img src="https://via.placeholder.com/120x40?text=App+Store" alt="App Store" /></a>
                <a href="#"><img src="https://via.placeholder.com/120x40?text=Google+Play" alt="Google Play" /></a>
            </div>
            </div>
        </div>
        <hr />
        */}
        <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
            <p className="copyright">
                © 2025 Farm2Door e-commerce website. All rights reserved. Powered by{' '}
                <a href="#">Codescandy</a>.
            </p>
            </div>
            <div className="col-md-6 text-md-end">
            <h6 className="d-inline-block me-3">Follow us on</h6>
            <div className="social-icons d-inline-block">
                <a href="https://www.facebook.com/share/1A56JdRASm/" target="_blank" rel="noopener noreferrer"><i className="bi bi-facebook"></i></a>
                <a href="https://wa.me/923120785886?text=Hello%20there%2C%20I%20Just%20visited%20your%20farm2door%20website%21" target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp"></i></a>
                <a href="#"><i className="bi bi-instagram"></i></a>
            </div>
            </div>
        </div>
        </div>
    </footer>
    </>
  );
}

export default Footer
