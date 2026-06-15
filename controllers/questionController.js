const { Question, Category } = require('../models');

exports.getQuestions = async (req, res, next) => {
  try {
    const { categoryId } = req.query;
    const filter = {};
    if (categoryId) {
      filter.categoryId = categoryId;
    }

    const questions = await Question.findAll({
      where: filter,
      include: [
        {
          model: Category,
          attributes: ['id', 'name']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(questions);
  } catch (error) {
    next(error);
  }
};

exports.createQuestion = async (req, res, next) => {
  try {
    const { questionText, answerText, categoryId } = req.body;

    if (!questionText || questionText.trim() === '') {
      return res.status(400).json({ error: 'Question text is required' });
    }
    if (!answerText || answerText.trim() === '') {
      return res.status(400).json({ error: 'Answer text is required' });
    }
    if (!categoryId) {
      return res.status(400).json({ error: 'Category ID is required' });
    }

    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const question = await Question.create({
      questionText: questionText.trim(),
      answerText: answerText.trim(),
      categoryId
    });

    const createdQuestion = await Question.findByPk(question.id, {
      include: [{ model: Category, attributes: ['id', 'name'] }]
    });

    res.status(201).json(createdQuestion);
  } catch (error) {
    next(error);
  }
};

exports.updateQuestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { questionText, answerText, categoryId } = req.body;

    const question = await Question.findByPk(id);
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }

    if (questionText !== undefined) {
      if (questionText.trim() === '') {
        return res.status(400).json({ error: 'Question text cannot be empty' });
      }
      question.questionText = questionText.trim();
    }

    if (answerText !== undefined) {
      if (answerText.trim() === '') {
        return res.status(400).json({ error: 'Answer text cannot be empty' });
      }
      question.answerText = answerText.trim();
    }

    if (categoryId !== undefined) {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
      question.categoryId = categoryId;
    }

    await question.save();

    const updatedQuestion = await Question.findByPk(question.id, {
      include: [{ model: Category, attributes: ['id', 'name'] }]
    });

    res.json(updatedQuestion);
  } catch (error) {
    next(error);
  }
};

exports.deleteQuestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const question = await Question.findByPk(id);
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }
    await question.destroy();
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    next(error);
  }
};
