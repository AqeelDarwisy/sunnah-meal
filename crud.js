// crud.js - include this via <script src="crud.js"></script> in each page
(function attachCRUD(){
  const KEY = "mealPlan_v1";

  function readPlans(){
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch(e){ console.error("readPlans parse error", e); return []; }
  }

  function saveAll(plans){
    localStorage.setItem(KEY, JSON.stringify(plans));
    return plans;
  }

  function createPlan(item){
    const plans = readPlans();
    plans.push(item);
    saveAll(plans);
    return item;
  }

  function updatePlan(index, newItem){
    const plans = readPlans();
    if (index < 0 || index >= plans.length) throw new Error("Invalid index");
    plans[index] = newItem;
    saveAll(plans);
    return newItem;
  }

  function deletePlan(index){
    const plans = readPlans();
    if (index < 0 || index >= plans.length) return null;
    const removed = plans.splice(index,1)[0];
    saveAll(plans);
    return removed;
  }

  function clearAll(){
    localStorage.removeItem(KEY);
    return [];
  }

  // expose
  window.CRUD = { readPlans, saveAll, createPlan, updatePlan, deletePlan, clearAll };
})();
