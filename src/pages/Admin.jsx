import { useState, useEffect } from 'react';
import axios from '../api/axios';
import { toast } from 'react-hot-toast';
import { Store, Users, ShoppingBag, Calendar } from 'lucide-react';
import AddRestaurantModal from '../components/AddRestaurantModal';
import ManageTablesModal from '../components/ManageTablesModal';
import ManageMenuModal from '../components/ManageMenuModal';
import ManageHallsModal from '../components/ManageHallsModal';

const Admin = () => {
  const [stats, setStats] = useState({
    restaurants: 0,
    reservations: 0,
    orders: 0,
    hallBookings: 0,
  });
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [hallBookings, setHallBookings] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddRestaurant, setShowAddRestaurant] = useState(false);
  const [showManageTables, setShowManageTables] = useState(false);
  const [showManageMenu, setShowManageMenu] = useState(false);
  const [showManageHalls, setShowManageHalls] = useState(false);
  const [restaurantToEdit, setRestaurantToEdit] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [restaurantToDelete, setRestaurantToDelete] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [restaurantsRes, reservationsRes, ordersRes, hallsRes] = await Promise.all([
        axios.get('/restaurants'),
        axios.get('/reservations/all'),
        axios.get('/orders/all'),
        axios.get('/hall-bookings/all'),
      ]);

      setStats({
        restaurants: restaurantsRes.data.length,
        reservations: reservationsRes.data.length,
        orders: ordersRes.data.length,
        hallBookings: hallsRes.data.length,
      });

      // Filter out invalid records
      const validRestaurants = restaurantsRes.data.filter(restaurant => 
        restaurant && restaurant.name
      );
      const validReservations = reservationsRes.data.filter(reservation => 
        reservation && reservation.restaurant && reservation.restaurant.name && reservation.user && reservation.user.name
      );
      const validOrders = ordersRes.data.filter(order => 
        order && order.restaurant && order.restaurant.name && order.user && order.user.name
      );
      const validHallBookings = hallsRes.data.filter(booking => 
        booking && booking.restaurant && booking.restaurant.name && booking.user && booking.user.name
      );

      setRestaurants(validRestaurants);
      setReservations(validReservations.slice(0, 5));
      setOrders(validOrders.slice(0, 5));
      setHallBookings(validHallBookings.slice(0, 5));
    } catch (error) {
      console.error('Error fetching admin data:', error);
      // Set empty arrays on error to prevent further issues
      setRestaurants([]);
      setReservations([]);
      setOrders([]);
      setHallBookings([]);
    } finally {
      setLoading(false);
    }
  };

  // status updates removed from admin UI

  const handleRestaurantAdded = (newRestaurant) => {
    if (restaurantToEdit) {
      // Update existing restaurant in the list
      setRestaurants(prev => prev.map(r => r._id === newRestaurant._id ? newRestaurant : r));
      setRestaurantToEdit(null);
    } else {
      // Add new restaurant
      setStats(prev => ({
        ...prev,
        restaurants: prev.restaurants + 1
      }));
      setRestaurants(prev => [...prev, newRestaurant]);
    }
  };

  const handleUpdateRestaurant = (restaurant) => {
    setRestaurantToEdit(restaurant);
    setShowAddRestaurant(true);
  };

  const handleCloseRestaurantModal = () => {
    setShowAddRestaurant(false);
    setRestaurantToEdit(null);
  };

  const handleDeleteClick = (restaurantId) => {
    setRestaurantToDelete(restaurantId);
    setShowDeleteConfirm(true);
  };

  const handleDeleteRestaurant = async () => {
    try {
      await axios.delete(`/restaurants/${restaurantToDelete}`);
      toast.success('Restaurant deleted successfully!');
      setRestaurants(prev => prev.filter(r => r._id !== restaurantToDelete));
      setStats(prev => ({
        ...prev,
        restaurants: prev.restaurants - 1
      }));
      setShowDeleteConfirm(false);
      setRestaurantToDelete(null);
    } catch (error) {
      console.error('Error deleting restaurant:', error);
      toast.error('Failed to delete restaurant');
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setRestaurantToDelete(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Restaurants</p>
                <p className="text-2xl font-bold text-gray-900">{stats.restaurants}</p>
              </div>
              <Store className="h-10 w-10 text-orange-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Reservations</p>
                <p className="text-2xl font-bold text-gray-900">{stats.reservations}</p>
              </div>
              <Calendar className="h-10 w-10 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Orders</p>
                <p className="text-2xl font-bold text-gray-900">{stats.orders}</p>
              </div>
              <ShoppingBag className="h-10 w-10 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hall Bookings</p>
                <p className="text-2xl font-bold text-gray-900">{stats.hallBookings}</p>
              </div>
              <Users className="h-10 w-10 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Restaurant Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {restaurants.map((restaurant) => (
              <div key={restaurant._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-900">{restaurant?.name || 'Unknown Restaurant'}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateRestaurant(restaurant)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDeleteClick(restaurant._id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{restaurant.location}</p>
                <p className="text-xs text-gray-500">{restaurant.cuisine}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Reservations</h2>
            <div className="space-y-3">
              {reservations.map((reservation) => (
                <div key={reservation._id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-medium text-gray-900">{reservation.user?.name || 'Unknown User'}</p>
                    <p className="text-sm text-gray-600">{reservation.restaurant?.name || 'Restaurant Not Found'}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(reservation.date).toLocaleDateString()} · {reservation.fromTime} - {reservation.toTime}
                    </p>
                    {reservation.isPaid && (
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Paid</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">Status: {reservation.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order._id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-medium text-gray-900">{order.user?.name || 'Unknown User'}</p>
                    <p className="text-sm text-gray-600">{order.restaurant?.name || 'Restaurant Not Found'}</p>
                    <p className="text-sm text-orange-600 font-medium">₹{order.totalAmount}</p>
                    {order.isPaid && (
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Paid</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">Status: completed</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Hall Bookings</h2>
            <div className="space-y-3">
              {hallBookings.map((booking) => (
                <div key={booking._id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-medium text-gray-900">{booking.user?.name || 'Unknown User'}</p>
                    <p className="text-sm text-gray-600">{booking.restaurant?.name || 'Restaurant Not Found'}</p>
                    <p className="text-xs text-gray-500">
                      {booking.hall?.name || 'Hall Not Found'} · {new Date(booking.eventDate).toLocaleDateString()} · {booking.fromTime} - {booking.toTime}
                    </p>
                    <p className="text-xs text-purple-600 font-medium">₹{Math.round(booking.totalAmount)}</p>
                    {booking.isPaid && (
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Paid</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">Status: {booking.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button 
              onClick={() => {
                setRestaurantToEdit(null);
                setShowAddRestaurant(true);
              }}
              className="bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700 font-medium"
            >
              Add Restaurant
            </button>
            <button 
              onClick={() => setShowManageTables(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 font-medium"
            >
              Manage Tables
            </button>
            <button 
              onClick={() => setShowManageMenu(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 font-medium"
            >
              Manage Menu
            </button>
            <button 
              onClick={() => setShowManageHalls(true)}
              className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 font-medium"
            >
              Manage Halls
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Click on any button above to manage restaurants, tables, menu items, and party halls
          </p>
        </div>
      </div>

      {/* Modals */}
      <AddRestaurantModal
        isOpen={showAddRestaurant}
        onClose={handleCloseRestaurantModal}
        onRestaurantAdded={handleRestaurantAdded}
        restaurant={restaurantToEdit}
      />
      
      <ManageTablesModal
        isOpen={showManageTables}
        onClose={() => setShowManageTables(false)}
      />
      
      <ManageMenuModal
        isOpen={showManageMenu}
        onClose={() => setShowManageMenu(false)}
      />
      
      <ManageHallsModal
        isOpen={showManageHalls}
        onClose={() => setShowManageHalls(false)}
      />

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Delete Restaurant</h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this restaurant? This will also delete all associated tables, menu items, and halls.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteRestaurant}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
