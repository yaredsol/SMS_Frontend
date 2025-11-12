import { CollectionQuery } from './collection.model';



export const collectionQueryBuilder = (
  request: CollectionQuery,
) => {
  const params = new URLSearchParams();
  if (request.pageSize !== undefined) {
    const pageSize ='pageSize';
    params.set(pageSize, request.pageSize.toString());
  }

  if (request.pageNumber !== undefined) {
    const pageNumber ='pageNumber';
    params.set(pageNumber, request.pageNumber.toString());
  }

  if (request.search !== undefined && request.search !== '') {
    params.set('search', request.search.toString());
  }


  return params;
};

