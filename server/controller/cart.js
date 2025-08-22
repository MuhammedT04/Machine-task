import cart from "../model/schemaCart.js";

const addToCart = async (req, res) => {
  try {
    const { id, name, price, image } = req.body;

    const already = await cart.findOne({ id });

    if (already === null) {
      await cart.create({
        id,
        prodectName: name,
        price,
        image,
        quantity: 1,
      });
       res.status(201).json({ message: "Item added successfully" });
    }else{
      return res.status(400).json({ message: "Item already exists" });
    }
  } catch (error) {
    console.error(error);
  }
};

const cartView = async (req, res) => {
  try {
    const data = await cart.find();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching cart items",
      error: error.message,
    });
  }
};

const edit = async (req, res) => {
  try {
    const { quantity, id } = req.body;

    await cart.findOneAndUpdate(
      { id },
      { $set: { quantity: quantity } },
      { new: true }
    );
  } catch (error) {
    console.error(error);
  }
};
const deletes = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await cart.findOneAndDelete({ id: id });

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export { addToCart, cartView, edit, deletes };
