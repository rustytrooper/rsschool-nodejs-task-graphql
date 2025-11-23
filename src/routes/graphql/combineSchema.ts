import {  GraphQLSchema } from 'graphql';
import { schemaQuery } from './query.js';
import { schemaMutation } from './mutation.js';


export const schema = new GraphQLSchema({
  query: schemaQuery,
  mutation: schemaMutation,
});
