import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { buildSchema, graphql } from 'graphql';

const plugin: FastifyPluginAsyncTypebox = async (fastify) => {
  let { prisma } = fastify;

  fastify.route({
    url: '/',
    method: 'POST',
    schema: {
      ...createGqlResponseSchema,
      response: {
        200: gqlResponseSchema,
      },
    },
    async handler(req) {
      // const { query, variables } = req.body;
      // const result = await graphql({
      //   schema,
      //   source: query,
      //   rootValue,
      //   variableValues: variables,
      //   contextValue: { prisma },
      // });
      // return result;
    },
  });
};

export default plugin;
