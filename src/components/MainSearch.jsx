import { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobsAction } from "../redux/actions";

const MainSearch = () => {
  const [query, setQuery] = useState("");
 const dispatch = useDispatch();
  const jobs = useSelector(state => state.jobs.jobs);

  const handleChange = e => setQuery(e.target.value);
   const handleSubmit = e => {
    e.preventDefault();
    dispatch(fetchJobsAction(query));
  };
  return (
    <Container className="mt-5">
      <Row className="text-center">
        <Col xs={10} className="mx-auto my-3">
          <h1 className="text-dark-emphasis title">Remote Jobs Search</h1>
        </Col>
        <Col xs={10} className="mx-auto">
          <Form onSubmit={handleSubmit}>
            <Form.Control type="search" value={query} onChange={handleChange} placeholder="...Type and press Enter" className="border-info text px-4"/>
          </Form>
        </Col>
        <Col xs={10} className="mx-auto mb-5 text py-5">
          {jobs.map(jobData => (
            <Job key={jobData._id} data={jobData} />
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default MainSearch;
