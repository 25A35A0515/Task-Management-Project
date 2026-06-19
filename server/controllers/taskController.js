exports.getTasks = (req, res) => {
    res.json([
      {
        title: "Learn MERN",
        completed: false,
      },
    ]);
  };