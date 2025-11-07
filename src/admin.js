// Admin Dashboard JavaScript

class AdminManager {
    constructor() {
        this.motorcycles = [];
        this.currentEditId = null;
        this.init();
    }

    init() {
        // Check authentication
        this.checkAuth();
        
        // Load motorcycles data
        this.loadMotorcycles();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Update dashboard stats
        this.updateStats();
        
        // Load motorcycles table
        this.loadMotorcyclesTable();
    }

    checkAuth() {
        const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
        const loginTime = parseInt(sessionStorage.getItem('adminLoginTime'));
        const currentTime = Date.now();
        const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours

        if (!isAuthenticated || (currentTime - loginTime > sessionDuration)) {
            window.location.href = 'admin.html';
            return;
        }
    }

    loadMotorcycles() {
        // Load from localStorage or use default data
        const savedMotorcycles = localStorage.getItem('motorcycles');
        if (savedMotorcycles) {
            this.motorcycles = JSON.parse(savedMotorcycles);
        } else {
            // Default motorcycle data
            this.motorcycles = [
                {
                    id: 1,
                    name: "Honda CB150R",
                    brand: "Honda",
                    price: 165000,
                    engine: "150cc",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
                    specs: {
                        type: "Sport",
                        fuel: "Gasoline",
                        transmission: "Manual"
                    }
                },
                {
                    id: 2,
                    name: "Yamaha YZF-R15",
                    brand: "Yamaha",
                    price: 180000,
                    engine: "155cc",
                    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400",
                    specs: {
                        type: "Sport",
                        fuel: "Gasoline",
                        transmission: "Manual"
                    }
                },
                {
                    id: 3,
                    name: "Honda PCX 160",
                    brand: "Honda",
                    price: 145000,
                    engine: "160cc",
                    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400",
                    specs: {
                        type: "Scooter",
                        fuel: "Gasoline",
                        transmission: "CVT"
                    }
                },
                {
                    id: 4,
                    name: "Suzuki GSX-R150",
                    brand: "Suzuki",
                    price: 175000,
                    engine: "147cc",
                    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400",
                    specs: {
                        type: "Sport",
                        fuel: "Gasoline",
                        transmission: "Manual"
                    }
                },
                {
                    id: 5,
                    name: "Kawasaki Ninja 400",
                    brand: "Kawasaki",
                    price: 320000,
                    engine: "399cc",
                    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
                    specs: {
                        type: "Sport",
                        fuel: "Gasoline",
                        transmission: "Manual"
                    }
                },
                {
                    id: 6,
                    name: "Yamaha NMAX 155",
                    brand: "Yamaha",
                    price: 135000,
                    engine: "155cc",
                    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400",
                    specs: {
                        type: "Scooter",
                        fuel: "Gasoline",
                        transmission: "CVT"
                    }
                }
            ];
            this.saveMotorcycles();
        }
    }

    saveMotorcycles() {
        localStorage.setItem('motorcycles', JSON.stringify(this.motorcycles));
        // Also update the main website data
        this.updateWebsiteData();
    }

    updateWebsiteData() {
        // This will be used by the main website
        localStorage.setItem('websiteMotorcycles', JSON.stringify(this.motorcycles));
    }

    setupEventListeners() {
        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            sessionStorage.removeItem('adminAuthenticated');
            sessionStorage.removeItem('adminLoginTime');
            window.location.href = 'admin.html';
        });

        // Add motorcycle button
        document.getElementById('addMotorcycleBtn').addEventListener('click', () => {
            this.openModal();
        });

        // Refresh data button
        document.getElementById('refreshDataBtn').addEventListener('click', () => {
            this.loadMotorcyclesTable();
            this.updateStats();
        });

        // Modal close buttons
        document.getElementById('closeModalBtn').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Motorcycle form
        document.getElementById('motorcycleForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveMotorcycle();
        });

        // Delete modal buttons
        document.getElementById('cancelDeleteBtn').addEventListener('click', () => {
            this.closeDeleteModal();
        });

        document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
            this.confirmDelete();
        });
    }

    updateStats() {
        const totalMotorcycles = this.motorcycles.length;
        const avgPrice = totalMotorcycles > 0 ? 
            Math.round(this.motorcycles.reduce((sum, m) => sum + m.price, 0) / totalMotorcycles) : 0;
        const uniqueBrands = [...new Set(this.motorcycles.map(m => m.brand))].length;
        const cartItems = JSON.parse(localStorage.getItem('cart') || '[]').length;

        document.getElementById('totalMotorcycles').textContent = totalMotorcycles;
        document.getElementById('avgPrice').textContent = `₱${avgPrice.toLocaleString()}`;
        document.getElementById('totalBrands').textContent = uniqueBrands;
        document.getElementById('cartItems').textContent = cartItems;
    }

    loadMotorcyclesTable() {
        const tbody = document.getElementById('motorcyclesTableBody');
        tbody.innerHTML = '';

        this.motorcycles.forEach(motorcycle => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${motorcycle.id}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <img class="h-10 w-10 rounded-full object-cover mr-3" src="${motorcycle.image}" alt="${motorcycle.name}">
                        <div class="text-sm font-medium text-gray-900">${motorcycle.name}</div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${motorcycle.brand}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₱${motorcycle.price.toLocaleString()}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${motorcycle.engine}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        ${motorcycle.specs.type}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onclick="adminManager.editMotorcycle(${motorcycle.id})" class="text-blue-600 hover:text-blue-900 mr-3">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button onclick="adminManager.deleteMotorcycle(${motorcycle.id})" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    openModal(motorcycle = null) {
        const modal = document.getElementById('motorcycleModal');
        const modalTitle = document.getElementById('modalTitle');
        const form = document.getElementById('motorcycleForm');

        if (motorcycle) {
            modalTitle.textContent = 'Edit Motorcycle';
            this.currentEditId = motorcycle.id;
            this.fillForm(motorcycle);
        } else {
            modalTitle.textContent = 'Add New Motorcycle';
            this.currentEditId = null;
            form.reset();
        }

        modal.classList.remove('hidden');
    }

    closeModal() {
        document.getElementById('motorcycleModal').classList.add('hidden');
        this.currentEditId = null;
    }

    fillForm(motorcycle) {
        document.getElementById('motorcycleId').value = motorcycle.id;
        document.getElementById('motorcycleName').value = motorcycle.name;
        document.getElementById('motorcycleBrand').value = motorcycle.brand;
        document.getElementById('motorcyclePrice').value = motorcycle.price;
        document.getElementById('motorcycleEngine').value = motorcycle.engine;
        document.getElementById('motorcycleImage').value = motorcycle.image;
        document.getElementById('motorcycleType').value = motorcycle.specs.type;
        document.getElementById('motorcycleFuel').value = motorcycle.specs.fuel;
        document.getElementById('motorcycleTransmission').value = motorcycle.specs.transmission;
    }

    saveMotorcycle() {
        const formData = {
            name: document.getElementById('motorcycleName').value,
            brand: document.getElementById('motorcycleBrand').value,
            price: parseInt(document.getElementById('motorcyclePrice').value),
            engine: document.getElementById('motorcycleEngine').value,
            image: document.getElementById('motorcycleImage').value || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            specs: {
                type: document.getElementById('motorcycleType').value,
                fuel: document.getElementById('motorcycleFuel').value,
                transmission: document.getElementById('motorcycleTransmission').value
            }
        };

        if (this.currentEditId) {
            // Edit existing motorcycle
            const index = this.motorcycles.findIndex(m => m.id === this.currentEditId);
            if (index !== -1) {
                this.motorcycles[index] = { ...this.motorcycles[index], ...formData };
            }
        } else {
            // Add new motorcycle
            const newId = Math.max(...this.motorcycles.map(m => m.id), 0) + 1;
            this.motorcycles.push({ id: newId, ...formData });
        }

        this.saveMotorcycles();
        this.loadMotorcyclesTable();
        this.updateStats();
        this.closeModal();

        // Show success message
        this.showNotification('Motorcycle saved successfully!', 'success');
    }

    editMotorcycle(id) {
        const motorcycle = this.motorcycles.find(m => m.id === id);
        if (motorcycle) {
            this.openModal(motorcycle);
        }
    }

    deleteMotorcycle(id) {
        this.currentDeleteId = id;
        document.getElementById('deleteModal').classList.remove('hidden');
    }

    closeDeleteModal() {
        document.getElementById('deleteModal').classList.add('hidden');
        this.currentDeleteId = null;
    }

    confirmDelete() {
        if (this.currentDeleteId) {
            this.motorcycles = this.motorcycles.filter(m => m.id !== this.currentDeleteId);
            this.saveMotorcycles();
            this.loadMotorcyclesTable();
            this.updateStats();
            this.closeDeleteModal();
            this.showNotification('Motorcycle deleted successfully!', 'success');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        } text-white`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'} mr-2"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize admin manager when page loads
let adminManager;
document.addEventListener('DOMContentLoaded', () => {
    adminManager = new AdminManager();
});
