<script setup></script>

<template>
  <div class="xtra-layout">
    <header class="main-header">
      <div class="nav-container">
        <div class="brand">
          <span class="accent">App_</span>Dev<span></span>
        </div>
        
        <nav>
          <RouterLink to="/about" class="nav-link">About Us</RouterLink>
        </nav>
      </div>
    </header>

    <main class="content-wrapper">
      <div class="page-container">
        <RouterView></RouterView>
      </div>
    </main>
  </div>
</template>

<style scoped>
.xtra-layout {
  min-height: 100vh;
  background-color: #f8fafc; 
  font-family: 'Montserrat', 'Inter', sans-serif;
}

.main-header {
  background-color: #ffffff;
  height: 80px;
  display: flex;
  align-items: center;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.03);
  border-bottom: 1px solid #edf2f7;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-size: 1.4rem;
  font-weight: 900;
  letter-spacing: -1px;
  color: #1e293b;
}

.brand .accent {
  color: #0ea5e9;
  margin-right: 2px;
}

.nav-link {
  text-decoration: none;
  color: #475569;
  font-weight: 700;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  padding: 10px 0;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #0ea5e9;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background-color: #0ea5e9;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.content-wrapper {
  padding: 50px 20px;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 8px; 
  padding: 40px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.05); 
  border: 1px solid rgba(226, 232, 240, 0.5);
  animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .nav-container { padding: 0 20px; }
  .page-container { padding: 20px; }
}
</style>
