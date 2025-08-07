export const ADD_TO = "ADD_TO";
export const DELETE = "DELETE";
export const LIST_JOBS = "LIST_JOBS";

export const deleteAction = (data) => {
  // eslint-disable-next-line no-unused-vars
  return (dispatch, getState) => {
    dispatch({
      type: DELETE,
      payload: data,
    });
  };
};

export const toggleAction = (param, data) => {
  // eslint-disable-next-line no-unused-vars
  return (dispatch, getState) => {
    dispatch({
      type: param ? DELETE : ADD_TO,
      payload: param ? data._id : data,
    });
  };
};

export const fetchJobsAction = (query) => {
  return async (dispatch) => {
    try {
      const response = await fetch(
        "https://strive-benchmark.herokuapp.com/api/jobs?search=" +
          query +
          "&limit=20"
      );
      if (response.ok) {
        const { data } = await response.json();
        dispatch({
          type: LIST_JOBS,
          payload: data,
        });
      } else {
        alert("Error fetching results");
      }
    } catch (error) {
      console.log(error);
    }
  };
};
