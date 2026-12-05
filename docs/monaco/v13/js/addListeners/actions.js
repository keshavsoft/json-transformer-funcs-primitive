export const actions = {
  renderButtonClickFunc: (event, matchElement) => {
    console.log("event, matchElement : ", event, matchElement);

  },
  generateSpecButtonClickFunc: (event, matchElement) => {
    console.log("kkkkkkkkk, matchElement : ", event, matchElement);
    const applyTemplate = window.ks.transformer.funcs.primitive.applyTemplate;
    const result = applyTemplate(data, template, true);
  }
};

export default actions;

