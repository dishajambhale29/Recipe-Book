import { useEffect, useState } from "react"

export default function Recipe()
{
    const [recipename, setRecipeName]=useState("");
    const[Ingredients,setIngredients]=useState("");
    const [Instructions,setInstructions]=useState("");
    const [recipes,setRecipes]=useState([]);
    const [editingId,setEditingId]=useState(null);

    //load recips to localstorage
    const saveRecipes=(updatedRecipes)=>{
        localStorage.setItem("recipes",JSON.stringify(updatedRecipes));
        setRecipes(updatedRecipes);

    }

    //load reciped from localstorage
    useEffect(()=>{
        const storedRecipes=JSON.parse(localStorage.getItem("recipes"))||[];
        setRecipes(storedRecipes);
    },[]);
    //Add recipes or update
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!recipename || !Ingredients || !Instructions)
        {
            alert("Please fill all fields");
            return;
        }

        if(editingId)
        {
            const updatedRecipes=recipes.map((r)=>r.id===editingId?{...r,name:recipename,Ingredients,Instructions}:r
        );

            saveRecipes(updatedRecipes)
            setEditingId(null)
        }

       else
        {
        const newRecipes={
            id:Date.now(),name:recipename,Ingredients,Instructions
        }
        saveRecipes([...recipes,newRecipes]);
       }

        //clear form
        setRecipeName("");
        setIngredients("");
        setInstructions("");
    }

    //delete recipe via id

    const handleDelete=(id)=>{
        const updatedRecipes=recipes.filter((r)=>r.id !== id);
        saveRecipes(updatedRecipes);
        setIngredients("");
        setInstructions("");
        setRecipeName("");
    }

   //edit recipe
    const handleEdit=(r)=>{
        setRecipeName(r.name);
        setIngredients(r.Ingredients);
        setInstructions(r.Instructions);
        setEditingId(r.id);
    }


    return (
        <div className="recipe-page">
            <div className="recipe-shell">
                <header className="recipe-header">
                    <div>
                        <p className="recipe-category">My Recipe Book</p>
                        <h1 className="recipe-heading">Cook with joy</h1>
                        <p className="recipe-copy">Add ingredients, save recipes, and quickly manage your favorites on any device.</p>
                    </div>
                    <div className="header-badge">Fresh ideas</div>
                </header>

                <form className="recipe-form" onSubmit={handleSubmit}>
                    <div className="form-top-row">
                        <h2 className="form-title">{editingId ? "Edit Recipe" : "Add Recipe"}</h2>
                        <button type="submit" className="primary-button">
                            {editingId ? "Update" : "Add"}
                        </button>
                    </div>

                    <div className="form-grid">
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                className="form-control"
                                value={recipename}
                                onChange={(e) => setRecipeName(e.target.value)}
                                placeholder="Enter recipe name"
                            />
                        </div>

                        <div className="form-group">
                            <label>Ingredients</label>
                            <input
                                type="text"
                                className="form-control"
                                value={Ingredients}
                                onChange={(e) => setIngredients(e.target.value)}
                                placeholder="Separate with commas"
                            />
                        </div>

                        <div className="form-group form-group-full">
                            <label>Instructions</label>
                            <textarea
                                className="form-control form-textarea"
                                value={Instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                                placeholder="Write instructions"
                            />
                        </div>
                    </div>
                </form>

                <section className="recipe-list-section">
                    <div className="section-top-row">
                        <h2 className="section-heading">All Recipes</h2>
                        <span className="recipe-count">{recipes.length} recipe{recipes.length !== 1 ? "s" : ""}</span>
                    </div>

                    {recipes.length === 0 && <p className="empty-message">No recipes added yet. Start by adding your favorite dish.</p>}

                    <div className="recipe-list">
                        {recipes.map((r) => (
                            <article key={r.id} className="recipe-card">
                                <div className="card-head">
                                    <h3 className="card-title">{r.name}</h3>
                                    <span className="card-label">Recipe</span>
                                </div>
                                <p className="card-subtitle">Ingredients</p>
                                <ul className="ingredient-list">
                                    {r.Ingredients.split(",").map((item, index) => (
                                        <li key={index}>{item.trim()}</li>
                                    ))}
                                </ul>
                                <p className="card-instructions">{r.Instructions}</p>
                                <div className="card-actions">
                                    <button onClick={() => handleEdit(r)} className="secondary-button edit-button">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(r.id)} className="secondary-button delete-button">
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}