import Todo from "../models/Todo.js";

export const getTodo = async (req, res) => {
  try {
    const todos = await Todo.find({});
    res.status(201).json({
      success: true,
      data: todos,
      message: "Todos fetched successfully",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTodoById = async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findById({ _id: id });
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found with this id",
      });
    }
    res.status(201).json({
      success: true,
      data: todo,
      message: `Todo of this id ${id} fetched successfully`,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
