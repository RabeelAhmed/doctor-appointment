const uploadImageToCloudinary = async file => {
  // In a real app, you would use Cloudinary API here
  // For now, we return a mock URL
  return "https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=200&h=200";
};

export default uploadImageToCloudinary;
