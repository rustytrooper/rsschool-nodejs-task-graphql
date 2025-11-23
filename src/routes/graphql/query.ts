import { GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLSchema } from 'graphql';
import { MemberType, MemberTypeId } from './types/member-type.js';
import { UserType } from './types/user.js';
import { UUIDType } from './types/uuid.js';
import { PostType } from './types/post.js';
import { ProfileType } from './types/profile.js';

export const schemaQuery = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'Query',
    fields: {
      user: {
        type: UserType,
        args: {
          id: { type: new GraphQLNonNull(UUIDType) },
        },
        resolve: async (src, { id }, cont) =>
          cont.prisma.user.findUnique({ where: { id } }),
      },
      users: {
        type: new GraphQLNonNull(new GraphQLList(UserType)),
        resolve: async (src, _, cont) => cont.prisma.user.findMany(),
      },
      post: {
        type: PostType,
        args: {
          id: { type: new GraphQLNonNull(UUIDType) },
        },
        resolve: async (src, { id }, cont) =>
          cont.prisma.post.findUnique({ where: { id } }),
      },
      posts: {
        type: new GraphQLNonNull(new GraphQLList(PostType)),
        resolve: async (src, _, cont) => cont.prisma.post.findMany(),
      },
      profile: {
        type: ProfileType,
        args: {
          id: { type: new GraphQLNonNull(UUIDType) },
        },
        resolve: async (src, { id }, cont) =>
          cont.prisma.profile.findUnique({ where: { id } }),
      },
      profiles: {
        type: new GraphQLNonNull(new GraphQLList(ProfileType)),
        resolve: async (src, _, cont) => cont.prisma.profile.findMany(),
      },
      memberType: {
        type: MemberType,
        args: {
          id: { type: new GraphQLNonNull(MemberTypeId) },
        },
        resolve: async (src, { id }, cont) =>
          cont.prisma.memberType.findUnique({ where: { id } }),
      },

      memberTypes: {
        type: new GraphQLNonNull(new GraphQLList(MemberType)),
        resolve: async (src, _, cont) => cont.prisma.memberType.findMany(),
      },
    },
  }),
});
