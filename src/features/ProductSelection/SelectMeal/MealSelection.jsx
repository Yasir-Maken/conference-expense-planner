import { useDispatch, useSelector } from "react-redux";
import { toggleMealSelection } from "./mealsSlice";

function MealSelection({ numberOfPeople }) {
  const mealsItems = useSelector((state) => state.meals);
  const dispatch = useDispatch();

  const handleMealSelection = (index) => {
    const item = mealsItems[index];
    if (item.selected && item.type === "mealForPeople") {
      // Ensure numberOfPeople is set before toggling selection
      const newNumberOfPeople = item.selected ? numberOfPeople : 0;
      dispatch(toggleMealSelection(index, newNumberOfPeople));
    } else {
      dispatch(toggleMealSelection(index));
    }
  };

  return (
    <>
      <div className="meal_selection">
        {mealsItems.map((item, index) => (
          <div className="meal_item" key={index} style={{ padding: 15 }}>
            <div className="inner">
              <input
                type="checkbox"
                id={`meal_${index}`}
                checked={item.selected}
                onChange={() => handleMealSelection(index)}
              />
              <label htmlFor={`meal_${index}`}> {item.name} </label>
            </div>
            <div className="meal_cost">${item.cost}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default MealSelection;
