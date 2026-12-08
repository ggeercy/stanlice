var _____WB$wombat$assign$function_____ = function (name) {
  return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name)) || globalThis[name];
};
if (!globalThis.__WB_pmw) {
  globalThis.__WB_pmw = function (obj) {
    this.__WB_source = obj;
    return this;
  };
}
{
  let window = _____WB$wombat$assign$function_____('window');
  let self = _____WB$wombat$assign$function_____('self');
  let document = _____WB$wombat$assign$function_____('document');
  let location = _____WB$wombat$assign$function_____('location');
  let top = _____WB$wombat$assign$function_____('top');
  let parent = _____WB$wombat$assign$function_____('parent');
  let frames = _____WB$wombat$assign$function_____('frames');
  let opener = _____WB$wombat$assign$function_____('opener');
  const basePath =
    window.location.pathname.includes('/collections/') ||
    window.location.pathname.includes('/category/') ||
    window.location.pathname.includes('/blogs/') ||
    window.location.pathname.includes('/apps/') ||
    window.location.pathname.includes('/pages/')
      ? '../../'
      : './';

  const headerHTML = `
    <div class="announcement-bar">
      <div></div> <!-- Spacer -->
      <div class="announcement-text">SUMMER SALE: 50% OFF</div>
      <div class="header-utilities" style="display: flex; align-items: center;">
        <a href="#" id="search-trigger" style="text-decoration: none; color: inherit; display: flex; align-items: center; margin-right: 15px; font-size: 0.8rem; font-weight: bold; text-transform: uppercase;">
          <span style="margin-right: 5px;">Search</span>
          <img src="https://cdn.jsdelivr.net/gh/ggeercy/stanlice/search.jpg" alt="Search" style="height: 18px;">
        </a>
        <a href="#" id="cart-trigger" class="cart-icon" style="text-decoration: none; color: inherit; display: flex; align-items: center; font-size: 0.8rem; font-weight: bold; text-transform: uppercase;">
          <span style="margin-right: 5px;">Your Cart</span>
          <img src="https://cdn.jsdelivr.net/gh/ggeercy/stanlice/shopping-cart--v2.jpg" alt="Cart" style="height: 20px; margin-right: 5px;">
          <span class="cart-count">0</span>
        </a>
      </div>
    </div>
    <nav class="main-nav">
      <a href="${basePath}index.html" style="text-decoration: none; display: inline-block; margin-bottom: 1rem;"><img src="https://cdn.jsdelivr.net/gh/ggeercy/stanlice/327188504_716514050064223_4409223823319238672_n.jpg" alt="Stanlice" style="height: 50px; display: block; margin: 0 auto;"></a>
      <ul class="nav-links">
        <li><a href="${basePath}category/new-in/">NEW IN</a></li>
        <li><a href="${basePath}category/bikini/">BIKINI</a></li>
        <li><a href="${basePath}category/one-piece/">ONE PIECE</a></li>
        <li><a href="${basePath}category/all-swimwear/">ALL SWIMWEAR</a></li>
        <li><a href="${basePath}category/clothing/">CLOTHING</a></li>
        <li><a href="${basePath}category/accessories/">ACCESSORIES</a></li>
        <li><a href="${basePath}reviews.html">REVIEWS</a></li>
      </ul>
    </nav>
`;

  const footerHTML = `
    <div class="stay-in-loop">
      <h2>STAY IN THE LOOP!</h2>
      <p style="font-size: 0.8rem; text-transform: uppercase;">Be The First To Know About The Latest Deals, Secret Sales, Style Updates & More!</p>
      <div class="loop-input-group">
        <input type="email" placeholder="Enter email">
        <button>&gt;</button>
      </div>
    </div>
    
    <div class="perks-bar">
      <div>
        <h4>Worldwide Delivery</h4>
        <p>US: 3-4 days - Europe: 3-4 days - Rest of the world: 7-9 days</p>
      </div>
      <div>
        <h4>24/7 Customer Support</h4>
        <p>We reply to emails within 24hrs</p>
      </div>
      <div>
        <h4>Secure Payment</h4>
        <p>SSL Encryption</p>
      </div>
    </div>

    <div class="main-footer">
      <div class="footer-columns">
        <div class="footer-col">
          <h4>SOCIAL NETWORKS</h4>
          <div style="margin-top: 1rem; display: flex; gap: 1.5rem; font-size: 1.2rem;">
            <a href="#" style="color: inherit; text-decoration: none;"><i class="fab fa-facebook-f"></i></a>
            <a href="#" style="color: inherit; text-decoration: none;"><i class="fab fa-instagram"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>HELP</h4>
          <ul>
            <li><a href="${basePath}blogs/news/">Blog</a></li>
            <li><a href="${basePath}pages/contact-us/">Contact us</a></li>
            <li><a href="${basePath}pages/track-order/">Track order</a></li>
            <li><a href="${basePath}pages/shipping-information/">Shipping Information</a></li>
            <li><a href="${basePath}pages/sizing-chart/">Sizing Chart</a></li>
            <li><a href="${basePath}pages/privacy-policy/">Privacy Policy</a></li>
            <li><a href="${basePath}pages/terms-of-service/">Terms of Service</a></li>
            <li><a href="${basePath}pages/returns/">Returns</a></li>
            <li><a href="${basePath}pages/cookies/">Cookies</a></li>
            <li><a href="${basePath}apps/trackingmor/">BEST WAY TO TRACK YOUR ORDER</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>SHOP NOW</h4>
          <ul>
            <li><a href="${basePath}category/new-in/">NEW IN</a></li>
            <li><a href="${basePath}category/bikini/">BIKINI</a></li>
            <li><a href="${basePath}category/one-piece/">ONE PIECE</a></li>
            <li><a href="${basePath}category/all-swimwear/">ALL SWIMWEAR</a></li>
            <li><a href="${basePath}category/clothing/">CLOTHING</a></li>
            <li><a href="${basePath}category/accessories/">ACCESSORIES</a></li>
            <li><a href="${basePath}reviews.html">REVIEWS</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>24H CUSTOMER SERVICE</h4>
          <p>Your satisfaction is our priority.</p>
          <br>
          <p>We answer your questions :</p>
          <br>
          <p>- By email or via our Facebook page within 24 hours.</p>
          <p>- By phone from Monday to Friday from 9:30 to 12h and from 14h to 17h.</p>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2026 Stanlice</p>
        <div class="payment-logos">
          <img src="https://cdn.shopify.com/shopifycloud/shopify/assets/payment_icons/american_express-12858714bc10cdf384b62b8f41d20f56d8c32c1b8fed98b662f2bfc158dcbcf0.svg" alt="AMEX" class="payment-icon">
          <img src="https://cdn.shopify.com/shopifycloud/shopify/assets/payment_icons/apple_pay-f6db0077dc7c325b436ecbdcf254239100b35b70b1663bc7523d7c424901fa09.svg" alt="Apple Pay" class="payment-icon">
          <img src="https://cdn.shopify.com/shopifycloud/shopify/assets/payment_icons/master-173035bc8124581983d4efa50cf8626e8553c2b311353fbf67485f9c1a2b88d1.svg" alt="Mastercard" class="payment-icon">
          <img src="https://cdn.shopify.com/shopifycloud/shopify/assets/payment_icons/paypal-49e4c1e03244b6d2de0d270ca0d22dd15da6e92cc7266e93eb43762df5aa355d.svg" alt="Paypal" class="payment-icon">
          <img src="https://cdn.shopify.com/shopifycloud/shopify/assets/payment_icons/visa-319d545c6fd255c9aad5eeaad21fd6f7f7b4fdbdb1a35ce83b89cca12a187f00.svg" alt="Visa" class="payment-icon">
        </div>
      </div>
    </div>
`;

  // Inject automatically immediately
  const header = document.querySelector('header');
  const footer = document.querySelector('footer');

  if (header && !header.querySelector('.main-nav')) {
    header.innerHTML = headerHTML + header.innerHTML;
  }

  if (footer && !footer.querySelector('.main-footer')) {
    footer.innerHTML = footerHTML + footer.innerHTML;
  }
}

/*
     FILE ARCHIVED ON 05:26:23 Sep 18, 2026 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 07:12:16 Dec 08, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.426
  load_resource: 197.105
  PetaboxLoader3.resolve: 69.893
  PetaboxLoader3.datanode: 126.679
*/
