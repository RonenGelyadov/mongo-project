// MongoDB Project Solutions

// use shop

// Part A - Find

// Task 1:

db.customers.countDocuments();

// Task 2:

db.customers.find({ city: 'Haifa' }, { name: 1, city: 1, _id: 0 });

// Task 3:

db.orders.find(
  { status: 'paid', total: { $gt: 100 } },
  { customer: 1, total: 1, _id: 0 },
);

// Task 4:

db.orders.countDocuments({ 'shipping.city': { $in: ['Haifa', 'Tel Aviv'] } });

// Task 5:

db.customers.find({ hobbies: 'chess' }, { name: 1, _id: 0 });

db.customers.find({ hobbies: { $all: ['chess', 'running'] } }, { name: 1, _id: 0 });

// Task 6:

db.products
  .find({ price: { $gte: 10, $lte: 30 } }, { name: 1, price: 1, _id: 0 })
  .sort({ price: 1 });

// Task 7:

db.orders.countDocuments({
  createdAt: { $gte: new Date('2026-06-01'), $lt: new Date('2026-06-08') },
});

// Task 8:

db.customers.find({ email: { $exists: false } }, { name: 1, _id: 0 });

db.customers.find({ email: { $type: 'null' } }, { name: 1, _id: 0 });

// Task 9:

db.customers.find({ city: { $nin: ['Haifa', 'Eilat'] } }, { name: 1, _id: 0 });

// Task 10:

db.customers.find({ name: /^[DN]/ }, { name: 1, _id: 0 });

// Task 11:

db.orders.find({}, { customer: 1, total: 1, _id: 0 }).sort({ total: -1 }).limit(2);

// Part B - Updates

// Task 12:

db.customers.updateOne({ name: 'Noa' }, { $push: { hobbies: 'reading' } });

db.customers.updateOne({ name: 'Noa' }, { $pull: { hobbies: 'chess' } });

db.customers.find({ name: 'Noa' }, { hobbies: 1, _id: 0 });

// Task 13:

db.products.updateOne({ name: 'Mug' }, { $addToSet: { tags: 'gift' } });

db.products.updateOne({ name: 'Mug' }, { $addToSet: { tags: 'gift' } });

db.products.find({ tags: { $size: 2 } });

// Task 14:

db.customers.updateOne({ name: 'Dana' }, { $set: { city: 'Eilat' } });

db.customers.countDocuments({ city: 'Eilat' });

// Task 15:

db.pageViews.updateOne({ page: 'home' }, { $inc: { views: 1 } }, { upsert: true });

db.pageViews.updateOne({ page: 'home' }, { $inc: { views: 1 } }, { upsert: true });

db.pageViews.updateOne({ page: 'home' }, { $inc: { views: 1 } }, { upsert: true });

db.pageViews.find({ page: 'home' });

// Part C - Aggregate

// Task 16:

db.orders.aggregate([
  { $match: { status: 'paid' } },
  { $group: { _id: '$customer', totalPaid: { $sum: '$total' } } },
  { $sort: { totalPaid: -1 } },
]);

// Task 17:

db.orders.aggregate([{ $group: { _id: '$status', avgTotal: { $avg: '$total' } } }]);

// Task 18:

db.orders.aggregate([{ $group: { _id: '$shipping.city', ordersCount: { $sum: 1 } } }]);

// Part D - Delete, Index and Distinct

// Task 19:

db.orders.deleteMany({ status: 'cancelled' });

db.orders.countDocuments();

// Task 20:

db.orders.createIndex({ customer: 1 });

db.orders.getIndexes();

// Task 21:

db.customers.distinct('city');

db.customers.distinct('city').length;

// Part E - Open Questions - in the questions.txt file.
